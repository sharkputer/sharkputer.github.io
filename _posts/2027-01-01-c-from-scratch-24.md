---
title: "C언어 처음부터 24편 — 사탕 가게 장부: 지금까지 만든 조각으로 가게를 열어요"
date: 2027-01-01 22:40:00 +0900
categories: [C언어]
tags: [c, 프로젝트, 구조체, 파일 입출력, 여러 파일]
series: c-from-scratch
series_order: 24
scene: "지금까지 만든 조각으로 가게를 열어요"
format: story
audience: 22편까지 읽은 사람(23편은 나중에 읽어도 괜찮아요). 문법은 배웠는데 프로그램 하나를 처음부터 끝까지 만들어 본 적이 없는 사람
keywords: [C언어 프로젝트, C언어 미니 프로젝트, 메뉴 프로그램, scanf 문자 입력 무한 반복, 구조체 파일 저장]
description: 손님 이름을 묻고, 사탕을 팔고, 껐다 켜도 남는 장부를 만들어요. 백 줄이 넘는 프로그램을 작은 함수로 나눠서 하나씩 붙여 봐요.
guide: >-
  배운 것을 모아 메뉴가 있는 프로그램 하나를 끝까지 만들어요. 조금 만들고 실행하기를 세 번 되풀이해요.
  숫자 대신 글자를 넣었더니 같은 말이 끝없이 나와서 왔다면 [여기](#손님부터-맞아요)만, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
history:
  - version: "1"
    date: 2027-01-01
    note: 처음 공개
    env: Windows 11 · VS Code 1.151.0 · C/C++ 확장 1.35.6 · MSYS2 gcc 16.2.0(Rev7)
made:
  tool: Claude Code 2.1.358(Hide), Antigravity 1.6.5(검토, 그림)
  ai:
    - model: opus-5.6-xhigh
      did: 글 쓰기, 비유 그림 구성하기(종이, 말풍선, 화살표, 번호, 배치), VS Code에서 버튼으로 실행해 화면 찍기
    - model: gemini-image
      did: 비유 그림에 나오는 캐릭터와 물건(가게, 점원, 사람, 장부) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "scanf"
    url: https://en.cppreference.com/w/c/io/fscanf
    note: "읽은 개수를 돌려주고, 못 읽은 글자는 남겨 두고, %*s는 읽어서 버린다는 근거"
  - title: "GCC: Object-like Macros"
    url: https://gcc.gnu.org/onlinedocs/cpp/Object-like-Macros.html
    note: "#define으로 정한 이름은 번역하기 전에 적힌 글자로 바뀐다는 근거"
---

드디어 가게를 여는 날이에요. 손님이 오면 이름과 개수를 묻고, 보고 싶을 때 장부를 펼치고, 문을 닫으면 파일에 남겨요. 다 만들면 이런 모습이에요.

{% include shot.html src="/assets/img/c-from-scratch/24/play/4-1-again.webp" w=778 h=652 alt="다 만든 가게 프로그램을 껐다가 다시 켠 화면. 빨간 상자 1은 2를 골라 나온 Jiu 3개 1500원, 2는 손님 2명, 모두 6000원, 3은 장부에 적었어요다." cap="① 어제 온 손님을 기억하고 ② 번 돈을 모두 합쳐 보여 주고 ③ 문을 닫을 때 장부에 적어요." %}

모르는 것은 거의 없어요. 지금까지 만든 조각을 이어 붙이기만 하면 돼요.

## 코드보다 먼저, 설계도

백 줄이 넘는 프로그램을 한 번에 쓰는 사람은 없어요. 먼저 가게가 하는 일을 종이에 적고, 일마다 점원을 한 명씩 정해요.

{% include art.html f="c-from-scratch/24-plan" cap="① 켜면 장부를 읽고 ② 손님에게 묻고 ③ 팔고 ④ 보여 주고 ⑤ 닫을 때 장부에 적어요." %}

| 할 일 | 점원 | 일하는 파일 |
|---|---|---|
| 숫자 물어보기 | `ask` | `main.c` |
| 사탕 팔기, 장부 보여 주기 | `sell`, `show` | `guest.c` |
| 장부 읽기, 장부에 적기 | `load`, `save` | `book.c` |

그리고 **조금 만들고 실행하고, 또 조금 만들고 실행해요.** 그래야 틀렸을 때 방금 적은 몇 줄만 보면 되거든요. 오늘은 세 번에 나눠서 만들어요.

22편에서 쓴 `c-shop` 폴더를 열어 주세요. 아직 없다면 [22편]({{ '/posts/c-from-scratch-22/' | relative_url }})의 「새 연습 폴더」대로 먼저 펼쳐 주세요.

## 1. 손님부터 맞아요 {#손님부터-맞아요}

메뉴를 고르는 것부터 만들어요. 파는 일은 아직 안 하고 말만 해요. `main.c`를 이걸로 바꾸세요. `guest.h`와 `guest.c`는 그대로 둬도 돼요.

```c
#include <stdio.h>

int ask(const char *question) {
    int n;

    printf("%s", question);
    while (scanf("%d", &n) != 1) {
        scanf("%*s");
        printf("숫자로 적어 주세요: ");
    }
    return n;
}

int main(void) {
    int menu = 0;

    while (menu != 3) {
        menu = ask("1 팔기, 2 보기, 3 닫기: ");
        if (menu == 1) {
            printf("팔기는 아직 만드는 중이에요\n");
        } else if (menu == 2) {
            printf("보기는 아직 만드는 중이에요\n");
        } else if (menu != 3) {
            printf("1, 2, 3 가운데 골라 주세요\n");
        }
    }
    printf("문을 닫았어요\n");
    return 0;
}
```

실행해서 `2`, `candy`, `9`, `3`을 차례로 쳐 보세요. 숫자를 물었는데 글자로 대답하는 손님도 있으니까요.

{% include shot.html src="/assets/img/c-from-scratch/24/play/2-1-frame.webp" w=778 h=702 alt="뼈대만 있는 main.c를 실행한 화면. 빨간 상자 1은 보기는 아직 만드는 중이에요, 2는 숫자로 적어 주세요, 3은 1, 2, 3 가운데 골라 주세요, 4는 문을 닫았어요다." cap="① 메뉴 고르기가 되고 ② 글자를 치면 다시 묻고 ③ 없는 번호도 알아채고 ④ 3이면 닫아요." %}

`ask`는 물음을 건네받아서 **숫자를 받을 때까지** 다시 묻는 점원이에요.

- `scanf`도 20편의 `fscanf`처럼 **읽은 개수**를 돌려줘요. 1이 아니면 숫자를 못 읽은 거예요.
- 못 읽은 글자는 버려지지 않고 그 자리에 남아 있어요. 그대로 두면 다음 `scanf`가 또 그 글자를 만나서 끝없이 되풀이해요.
- 그래서 `scanf("%*s")`로 치워요. `%s`에 별을 넣으면 **읽어서 버리라**는 말이에요. 담을 상자도 필요 없어요.

## 2. 팔고, 보여 줘요

이제 파는 점원과 보여 주는 점원을 만들어요. 먼저 설명서 `guest.h`를 이걸로 바꿔요.

```c
#pragma once

#define MAX 100
#define PRICE 500

struct guest {
    char name[20];
    int count;
    int paid;
};

int sell(struct guest *list, int people, const char *name, int n);
void show(const struct guest *list, int people);
```

`#define`은 숫자에 **이름을 붙이는** 줄이에요. `MAX`는 장부에 적을 수 있는 손님 수, `PRICE`는 사탕 한 개 값이에요. 번역하기 전에 `PRICE`라고 적힌 곳을 모두 `500`으로 바꿔 줘요. 사탕 값을 올릴 때 이 한 줄만 고치면 돼요. 끝에 `;`은 안 붙여요.

다음은 `guest.c`예요. 22편에서 적은 것을 지우고 이걸로 바꿔요.

```c
#include <stdio.h>
#include <string.h>
#include "guest.h"

int find(const struct guest *list, int people, const char *name) {
    for (int i = 0; i < people; i++) {
        if (strcmp(list[i].name, name) == 0) {
            return i;
        }
    }
    return -1;
}

int sell(struct guest *list, int people, const char *name, int n) {
    int i = find(list, people, name);

    if (i == -1) {
        if (people == MAX) {
            printf("장부가 꽉 찼어요\n");
            return people;
        }
        i = people;
        people = people + 1;
        strcpy(list[i].name, name);
        list[i].count = 0;
        list[i].paid = 0;
    }
    list[i].count = list[i].count + n;
    list[i].paid = list[i].paid + n * PRICE;
    return people;
}

void show(const struct guest *list, int people) {
    int sum = 0;

    for (int i = 0; i < people; i++) {
        printf("%s %d개 %d원\n", list[i].name, list[i].count, list[i].paid);
        sum = sum + list[i].paid;
    }
    printf("손님 %d명, 모두 %d원\n", people, sum);
}
```

- `find`는 이름으로 도시락을 찾아서 **몇 번인지** 돌려줘요. 없으면 `-1`이에요. 칸 번호는 0부터라서 -1번은 있을 수 없거든요. `guest.c` 안에서만 쓰니까 설명서에는 안 적었어요.
- `sell`은 처음 온 손님이면 새 도시락을 꺼내 이름을 적고, 온 적이 있으면 그 도시락에 더해요. 건넨 손님 수는 베껴 간 것이라 여기서 늘려도 `main`은 몰라요. 그래서 **늘어난 손님 수를 돌려줘요.**

마지막으로 `main.c`에서 점원을 불러요. `#include <stdio.h>` 아래에 설명서를 붙이고, `main`을 이걸로 바꿔요. `ask`는 그대로 둬요.

```c
#include "guest.h"
```

```c
int main(void) {
    struct guest list[MAX];
    int people = 0;
    int menu = 0;

    while (menu != 3) {
        menu = ask("1 팔기, 2 보기, 3 닫기: ");
        if (menu == 1) {
            char name[20];

            printf("이름: ");
            scanf("%19s", name);
            int n = ask("몇 개: ");
            people = sell(list, people, name, n);
        } else if (menu == 2) {
            show(list, people);
        } else if (menu != 3) {
            printf("1, 2, 3 가운데 골라 주세요\n");
        }
    }
    printf("문을 닫았어요\n");
    return 0;
}
```

`Jiu`에게 2개, `Minjun`에게 9개, 다시 `Jiu`에게 1개를 팔고 `2`를 골라 보세요.

{% include shot.html src="/assets/img/c-from-scratch/24/play/3-1-sell.webp" w=778 h=774 alt="사탕을 세 번 팔고 장부를 본 화면. 빨간 상자 1은 Jiu 3개 1500원, 2는 Minjun 9개 4500원, 3은 손님 2명, 모두 6000원이다." cap="① 두 번 온 Jiu는 더해져서 3개, ② Minjun은 9개, ③ 세 번 팔았지만 손님은 2명이에요." %}

## 3. 장부에 남겨요

문을 닫으면 모두 사라지니까, 20편에서 배운 장부를 붙여요. 장부 일은 손님 일과 다르니 파일도 따로 만들어요. 새 파일 `book.h`예요.

```c
#pragma once
#include "guest.h"

int load(struct guest *list);
void save(const struct guest *list, int people);
```

새 파일 `book.c`예요.

```c
#include <stdio.h>
#include "book.h"

int load(struct guest *list) {
    int people = 0;
    FILE *book = fopen("shop.txt", "r");

    if (book == NULL) {
        return 0;
    }
    while (people < MAX) {
        struct guest *who = &list[people];

        if (fscanf(book, "%19s %d %d", who->name, &who->count, &who->paid) != 3) {
            break;
        }
        people = people + 1;
    }
    fclose(book);
    return people;
}

void save(const struct guest *list, int people) {
    FILE *book = fopen("shop.txt", "w");

    if (book == NULL) {
        printf("장부를 못 열었어요\n");
        return;
    }
    for (int i = 0; i < people; i++) {
        fprintf(book, "%s %d %d\n", list[i].name, list[i].count, list[i].paid);
    }
    fclose(book);
    printf("장부에 적었어요\n");
}
```

- `load`는 장부를 읽어 도시락에 담고 **손님 수**를 돌려줘요. 장부가 없으면 처음 여는 날이니까, 에러라고 하지 않고 0명이라고 해요.
- `&who->count`는 `who`가 가리키는 도시락의 **`count` 칸이 있는 곳**이에요. `who->name`은 배열이라 20편에서처럼 `&`를 안 붙여요.
- `save`는 도시락을 한 줄씩 적어요. `"w"`는 백지에 새로 쓰기지만, 어제 것까지 모두 `list`에 들어 있으니 괜찮아요.

이제 `main.c`에서 **세 곳만** 고쳐요.

1. `#include "guest.h"` 아래에 `#include "book.h"`를 한 줄 더 적어요.
2. `int people = 0;`을 `int people = load(list);`로 바꿔요. 켜자마자 장부를 읽어요.
3. `printf("문을 닫았어요\n");` 윗줄에 `save(list, people);`을 적어요.

<details markdown="1">
<summary>다 고친 main.c 보기</summary>

```c
#include <stdio.h>
#include "guest.h"
#include "book.h"

int ask(const char *question) {
    int n;

    printf("%s", question);
    while (scanf("%d", &n) != 1) {
        scanf("%*s");
        printf("숫자로 적어 주세요: ");
    }
    return n;
}

int main(void) {
    struct guest list[MAX];
    int people = load(list);
    int menu = 0;

    while (menu != 3) {
        menu = ask("1 팔기, 2 보기, 3 닫기: ");
        if (menu == 1) {
            char name[20];

            printf("이름: ");
            scanf("%19s", name);
            int n = ask("몇 개: ");
            people = sell(list, people, name, n);
        } else if (menu == 2) {
            show(list, people);
        } else if (menu != 3) {
            printf("1, 2, 3 가운데 골라 주세요\n");
        }
    }
    save(list, people);
    printf("문을 닫았어요\n");
    return 0;
}
```

</details>

아까처럼 세 번 팔고 `3`으로 닫으세요. 그리고 **한 번 더 실행해서** 바로 `2`를 고르고, `3`으로 닫아 보세요. 맨 위에서 본 화면이 나와요. 껐다 켰는데도 손님을 기억해요!

{% include pic.html src="/assets/img/c-from-scratch/24/play/4-2-file.webp" w=640 h=256 t="장부 파일" alt="탐색기에서 shop.txt를 연 화면. 빨간 상자 1은 목록의 shop.txt, 2는 파일 안에 적힌 Jiu 3 1500과 Minjun 9 4500이다." cap="① 왼쪽 목록의 shop.txt를 눌러 보면 ② 도시락이 한 줄씩 적혀 있어요." %}

{% include art.html f="c-from-scratch/24-day" cap="① 켜면 장부에서 읽어 오고 ② 파는 동안은 도시락에 적고 ③ 닫을 때 장부로 옮겨 적어요." %}

`main.c`에는 `guest.h`가 두 번 붙어요. 직접 한 번, `book.h`를 통해서 또 한 번이요. 22편에서 적어 둔 `#pragma once`가 여기서 일해요.

<details markdown="1">
<summary>더 알아보기: 이상한 손님이 오면</summary>

실제로 이렇게 대답해 봤어요.

| 손님이 한 일 | 가게는 |
|---|---|
| 개수에 `두개`라고 적기 | 숫자로 적어 달라고 다시 물어요 |
| 이름에 `Kim Jiu`처럼 빈칸 넣기 | 이름은 `Kim`이 되고, 남은 `Jiu`는 개수 자리에서 걸려서 숫자로 적어 달라고 해요 |
| 이름을 26글자로 적기 | 19글자까지만 적고, 남은 글자는 개수 자리에서 걸려서 숫자로 적어 달라고 해요 |
| 개수에 `-3`이라고 적기 | 그대로 팔아요! 해 보기 1번에서 고쳐 보세요 |

`%19s`가 아니라 `%s`였다면 긴 이름이 남의 자리까지 넘쳤을 거예요.

</details>

<details markdown="1">
<summary>더 알아보기: 중간에 꺼지거나, 손님이 100명을 넘으면</summary>

장부에는 문을 닫을 때만 적어요. 중간에 창을 닫아 버리면 그날 판 것은 안 남아요. 걱정되면 `people = sell(…);` 바로 다음 줄에도 `save(list, people);`을 적으면 돼요.

도시락은 `MAX`개, 그러니까 100개까지예요. 더 많이 받고 싶으면 `MAX`를 늘리면 되고, 문을 열 때 몇 명까지 받을지 물어보고 18편의 `malloc`으로 그만큼 창고를 빌려도 돼요.

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. `-3`개를 팔면 장부에서 사탕이 줄어들어요. 1보다 작은 수를 넣으면 `한 개부터 팔아요`라고 하고 팔지 않게 고쳐 보세요.
2. 가장 많이 산 손님을 알려 주는 메뉴를 넣어 보세요. `3 단골, 4 닫기`로 바꾸고, 점원 `best`를 만들어요. 손님이 한 명도 없을 때는 어떻게 할지도 정해 보세요.

<details markdown="1">
<summary>1번 답 보기</summary>

`main.c`에서 개수를 받은 다음을 이렇게 바꿔요.

```c
            int n = ask("몇 개: ");
            if (n < 1) {
                printf("한 개부터 팔아요\n");
            } else {
                people = sell(list, people, name, n);
            }
```

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

`guest.h`의 맨 아래에 소개를 적어요.

```c
void best(const struct guest *list, int people);
```

`guest.c`의 맨 아래에 하는 일을 적어요.

```c
void best(const struct guest *list, int people) {
    int top = 0;

    if (people == 0) {
        printf("아직 손님이 없어요\n");
        return;
    }
    for (int i = 1; i < people; i++) {
        if (list[i].count > list[top].count) {
            top = i;
        }
    }
    printf("단골은 %s, %d개\n", list[top].name, list[top].count);
}
```

`main.c`에서는 메뉴 글과 번호를 바꾸고, `best`를 부르는 자리를 넣어요.

```c
    while (menu != 4) {
        menu = ask("1 팔기, 2 보기, 3 단골, 4 닫기: ");
```

```c
        } else if (menu == 3) {
            best(list, people);
        } else if (menu != 4) {
            printf("1, 2, 3, 4 가운데 골라 주세요\n");
        }
```

먼저 왼쪽 목록에서 `shop.txt`를 오른쪽 버튼으로 눌러 **삭제(Delete)**하세요. 전에 판 것이 남아 있으면 거기에 더해지거든요. 그리고 Jiu에게 2개, Minjun에게 9개를 팔고 `3`을 고르면 이렇게 나와요.

```text
단골은 Minjun, 9개
```

`top`에는 개수가 아니라 **몇 번 손님인지**를 담았어요. 그래야 이름도 꺼낼 수 있어요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 할 일을 먼저 적고, 일마다 함수를 하나씩 정해요.
- **조금 만들고 실행하기**를 되풀이해요. 처음에는 `아직 만드는 중`이라고만 해도 돼요.
- `scanf`가 숫자를 못 읽으면 1이 아닌 수를 돌려줘요. 남은 글자는 `scanf("%*s")`로 버리고 다시 물어요.
- `#define PRICE 500`처럼 자주 쓰는 숫자에는 이름을 붙여요.

</div>

`printf` 한 줄로 시작했는데, 파일 다섯 개짜리 가게를 열었어요. 이 가게는 이제 여러분 거예요. 값도 메뉴도 마음대로 바꿔 보세요. 마지막 글에서는 여기까지 온 길을 한 번 돌아보고, **다음에 갈 만한 길**을 이야기해요.
