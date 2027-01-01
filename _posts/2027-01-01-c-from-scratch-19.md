---
title: "C언어 처음부터 19편 — 구조체: 이름과 개수가 따로 놀아요"
date: 2027-01-01 21:40:00 +0900
categories: [C언어]
tags: [c, 구조체, struct, 구조체 배열, 구조체 포인터]
series: c-from-scratch
series_order: 19
scene: "이름과 개수가 따로 놀아요"
format: story
audience: 17편의 포인터 배열까지 읽은 사람. 이름, 개수, 값처럼 짝이 되는 것을 배열 여러 개로 관리하다가 어긋나서 찾아온 사람
keywords: [C언어 구조체, struct 사용법, 구조체 배열, 구조체 포인터 화살표, 점과 화살표 차이]
description: 짝이 되는 값들을 배열 여러 개에 나눠 담으면 금방 어긋나요. 이름, 개수, 낸 돈을 도시락 하나에 담고, 통째로 옮기고, 함수에게 고쳐 달라고 맡겨 봐요.
guide: >-
  서로 다른 값을 한 묶음으로 담고, 그 묶음을 배열과 함수에서 쓰는 법을 배워요.
  점(`.`)과 화살표(`->`)가 헷갈려서 왔다면 [여기](#점원에게-고쳐-달라고-하기)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(점원, 사람, 도시락) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "Struct declaration"
    url: https://en.cppreference.com/w/c/language/struct
    note: "칸을 적은 차례대로 놓고, 칸 사이에 빈칸이 끼어들 수 있다는 근거"
  - title: "Member access operators"
    url: https://en.cppreference.com/w/c/language/operator_member_access
    note: "점은 묶음에서, 화살표는 묶음의 주소에서 칸을 고른다는 근거"
  - title: "Assignment operators: Simple assignment"
    url: https://en.cppreference.com/w/c/language/operator_assignment
    note: "같은 종류의 구조체는 = 로 통째로 베낄 수 있다는 근거"
---

손님이 늘어서 이름 배열과 개수 배열을 나란히 만들었어요. Jiu는 2개, Minjun은 9개, Sora는 4개를 샀어요. 가장 많이 산 손님을 맨 위에 두려고 0번과 1번의 자리를 바꿔 볼게요. `guest.c`를 새로 만들어서 실행해 보세요.

{% include pic.html src="/assets/img/c-from-scratch/19/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 guest.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 guest.c로 치고 Enter." %}

```c
#include <stdio.h>

int main(void) {
    const char *name[3] = {"Jiu", "Minjun", "Sora"};
    int count[3] = {2, 9, 4};
    int temp = count[0];

    count[0] = count[1];
    count[1] = temp;
    for (int i = 0; i < 3; i++) {
        printf("%s %d개\n", name[i], count[i]);
    }
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/19/play/2-1-apart.webp" w=778 h=526 alt="guest.c를 실행한 VS Code. 빨간 상자 1은 코드의 count[0] = count[1];, 2는 터미널의 Jiu 9개, 3은 Minjun 2개다." cap="① 자리를 바꿨더니 ② Jiu가 9개, ③ Minjun이 2개를 샀대요." %}

9개를 산 손님은 Minjun이에요. 개수만 자리를 바꾸고 이름은 그대로 둬서 어긋난 거예요. 번역가도 아무 말이 없어요. 배열 두 개가 짝이라는 건 우리만 알거든요.

{% include art.html f="c-from-scratch/19-apart" cap="이름은 그대로인데 개수만 자리를 바꿔서, 짝이 안 맞아요." %}

이름도 같이 바꾸면 되죠. 그런데 낸 돈까지 적으면 배열이 세 개, 전화번호까지 적으면 네 개예요. 바꿀 때마다 하나도 빠뜨리면 안 돼요. 한 손님의 것은 **한 묶음으로** 담는 게 나아요.

## 칸이 나뉜 도시락

배열은 모든 칸에 같은 종류만 담아요. 그런데 도시락은 칸마다 다른 반찬을 담죠? 한 칸에는 이름, 한 칸에는 개수, 한 칸에는 낸 돈을 담으면 돼요. C에서는 이런 묶음을 **구조체**라고 해요.

Jiu의 도시락을 만들고, 사탕을 하나 더 산 것으로 고쳐 볼게요. 사탕은 한 개에 500원이에요. `guest.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

struct guest {
    char name[20];
    int count;
    int paid;
};

int main(void) {
    struct guest first = {"Jiu", 2, 1000};

    first.count = first.count + 1;
    first.paid = first.paid + 500;
    printf("%s %d개 %d원\n", first.name, first.count, first.paid);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/19/play/3-1-lunch.webp" w=778 h=510 alt="구조체를 쓴 guest.c를 실행한 화면. 빨간 상자 1은 코드의 struct guest {, 2는 struct guest first, 3은 first.count, 4는 터미널의 Jiu 3개 1500원이다." cap="① 도시락 틀을 정하고 ② 틀대로 하나 만들어서 ③ 칸을 골라 고쳤더니 ④ 3개, 1500원이 됐어요." %}

{% include art.html f="c-from-scratch/19-lunch" cap="① 틀을 정하고 ② 틀대로 도시락을 만들고 ③ 점을 찍어 칸을 골라요." %}

1. `struct guest { … };` — 도시락 **틀**이에요. 어떤 칸이 있는지만 정해요. 아직 도시락은 하나도 없어요. 이름 칸은 글자를 직접 담으려고 20칸짜리 `char` 배열로 만들었어요. 틀은 모든 함수가 쓸 수 있게 `#include` 바로 아래에 적어요.
2. `struct guest first = {"Jiu", 2, 1000};` — 틀대로 진짜 도시락을 만들어요. `struct guest`가 `int`처럼 종류를 말하는 자리이고, `first`가 이름표예요. 중괄호 안의 값은 틀에 적은 차례대로 담겨요.
3. `first.count` — 점 `.`을 찍고 칸 이름을 적으면 그 칸을 골라요. 고른 칸은 보통 상자처럼 쓰면 돼요.

### 틀 끝에도 세미콜론

틀을 닫는 중괄호 뒤에는 `;`이 붙어요. 함수에는 안 붙이니까 빼먹기 쉬워요. 일부러 지우고 실행해 보세요.

{% include shot.html src="/assets/img/c-from-scratch/19/play/3-2-semi.webp" w=778 h=514 alt="틀 끝의 세미콜론을 지우고 실행한 화면. 빨간 상자 1은 코드 7번 줄의 닫는 중괄호, 2는 문제 탭의 expected ';', identifier or '(' before 'int' 줄이다." cap="① 세미콜론을 뺐더니 ② int 앞에 ;이 있어야 한대요." %}

에러는 `int main` 줄에서 났어요. 번역가는 틀이 끝난 줄 모르고 다음 줄까지 읽다가 알아챘거든요. 1편에서처럼 에러가 난 줄이 멀쩡하면 **그 윗줄**을 보세요. 다 봤으면 `;`을 다시 적어 두고요.

## 도시락째 바꿔요

이제 손님 세 명의 도시락을 배열에 담아요. 그리고 처음에 하려던 대로 0번과 1번을 바꿔요. `guest.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

struct guest {
    char name[20];
    int count;
    int paid;
};

int main(void) {
    struct guest list[3] = {
        {"Jiu", 2, 1000},
        {"Minjun", 9, 4500},
        {"Sora", 4, 2000}
    };
    struct guest temp = list[0];

    list[0] = list[1];
    list[1] = temp;
    for (int i = 0; i < 3; i++) {
        printf("%s %d개 %d원\n", list[i].name, list[i].count, list[i].paid);
    }
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/19/play/4-1-swap.webp" w=778 h=706 alt="구조체 배열의 두 칸을 바꾼 코드를 실행한 화면. 빨간 상자 1은 코드의 list[0] = list[1];, 2는 터미널의 Minjun 9개 4500원, 3은 Jiu 2개 1000원이다." cap="① 도시락째 바꿨더니 ② 9개를 산 Minjun이 맨 위로 왔고, ③ Jiu는 2개 그대로예요." %}

{% include art.html f="c-from-scratch/19-swap" cap="도시락을 통째로 바꾸면 안에 든 것이 모두 같이 움직여요." %}

`list[0].name`은 0번 도시락의 이름 칸이에요. 몇 번 도시락인지 먼저 고르고, 점을 찍어 칸을 골라요.

도시락끼리 `=`를 쓰면 **모든 칸이 한꺼번에** 베껴져요. 16편에서 배열에는 `=`로 글자를 못 넣었는데, 도시락에 담긴 배열 `name`은 도시락을 따라 같이 베껴져요. 챙길 것이 하나뿐이니 짝이 어긋날 일도 없고요.

## 점원에게 고쳐 달라고 하기 {#점원에게-고쳐-달라고-하기}

손님이 사탕을 하나 더 살 때마다 두 칸을 고치는 일은 점원 `add`에게 맡겨요. 도시락도 함수에 건넬 때는 **베껴서** 넘어가요. 그래서 15편에서 한 것처럼 도시락이 **있는 곳**을 건네야 해요. `guest.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

struct guest {
    char name[20];
    int count;
    int paid;
};

void add(struct guest *who) {
    who->count = who->count + 1;
    who->paid = who->paid + 500;
}

int main(void) {
    struct guest first = {"Jiu", 2, 1000};

    add(&first);
    printf("%s %d개 %d원\n", first.name, first.count, first.paid);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/19/play/5-1-add.webp" w=778 h=590 alt="구조체의 주소를 함수에 건넨 코드를 실행한 화면. 빨간 상자 1은 코드의 add(&first), 2는 who->count = who->count + 1;, 3은 터미널의 Jiu 3개 1500원이다." cap="① 도시락이 있는 곳을 건네고 ② 찾아가서 칸을 고쳤더니 ③ 3개, 1500원이 됐어요." %}

{% include art.html f="c-from-scratch/19-arrow" cap="① 도시락이 있는 곳을 적어 주면 ② 점원이 찾아가서 ③ 칸에 든 것을 고쳐요." %}

1. `add(&first)` — 주문서에 `first`가 있는 곳을 적어요. 받는 쪽의 `struct guest *who`는 그 주소를 담는 포인터예요. `int *`처럼 종류 뒤에 별을 붙였어요.
2. `who->` — 적힌 곳으로 찾아가요. 빼기 `-`와 `>`를 붙여 쓴 **화살표**예요.
3. `who->count = who->count + 1;` — 거기 있는 도시락의 개수 칸을 고쳐요. 낸 돈 칸도 똑같이 고쳐요.

점과 화살표 가운데 무엇을 쓸지는 **내가 무엇을 들고 있는지** 보면 돼요.

| 들고 있는 것 | 칸을 고를 때 |
|---|---|
| 도시락 `first` | `first.count` |
| 도시락이 있는 곳 `who` | `who->count` |

헷갈려도 괜찮아요. 있는 곳을 들고 있는데 점을 찍어서 `who.count`라고 적으면, 번역가가 이렇게 물어봐요.

```text
'who' is a pointer; did you mean to use '->'?
```

"`who`는 포인터인데, `->`를 쓰려던 거 아니에요?"라는 말이에요.

<details markdown="1">
<summary>더 알아보기: 도시락끼리 ==로 비교할 수 있나요?</summary>

도시락 `a`와 `b`가 같은지 보려고 `if (a == b)`라고 적으면 번역이 안 돼요.

```text
invalid operands to binary == (have 'struct guest' and 'struct guest')
```

`==`로는 도시락 두 개를 비교할 수 없다는 말이에요. 칸을 하나씩 골라서 비교해야 해요. 이름 칸은 문자열이니까 맨 위에 `#include <string.h>`를 적고 16편의 `strcmp`를 써요.

```c
    if (strcmp(a.name, b.name) == 0 && a.count == b.count && a.paid == b.paid) {
```

</details>

<details markdown="1">
<summary>더 알아보기: 도시락의 크기는 칸을 더한 것과 다를 수 있어요</summary>

`char` 칸 하나와 `int` 칸 하나를 묶고 `sizeof`로 재 봤어요. 1 더하기 4니까 5바이트일까요?

```c
#include <stdio.h>

struct tag {
    char mark;
    int price;
};

int main(void) {
    printf("char는 %d바이트\n", (int)sizeof(char));
    printf("int는 %d바이트\n", (int)sizeof(int));
    printf("둘을 묶으면 %d바이트\n", (int)sizeof(struct tag));
    return 0;
}
```

```text
char는 1바이트
int는 4바이트
둘을 묶으면 8바이트
```

컴퓨터는 `int`를 4의 배수인 자리에 두는 걸 좋아해요. 그래서 `char` 칸 뒤에 안 쓰는 자리 3바이트를 끼워 넣었어요. 크기가 필요할 때는 손으로 더하지 말고 `sizeof`로 재세요.

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 과자 도시락 `struct snack`을 만들어 보세요. 이름, 값, 남은 개수 칸이 있어요. 사탕(500원, 12개), 젤리(700원, 0개), 초콜릿 쿠키(1200원, 3개)를 배열에 담고, 남은 개수가 0이면 `젤리: 다 팔렸어요`, 아니면 `사탕: 500원, 12개 남음`처럼 찍어 보세요.
2. 손님 배열을 건네면 낸 돈을 모두 더해 돌려주는 함수 `total`을 만들어 보세요. 위의 세 손님이면 `오늘 번 돈은 7500원`이 나와야 해요. 14편에서 배열을 함수에 건넬 때 무엇을 같이 건넸는지 떠올려 보세요.

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

struct snack {
    char name[20];
    int price;
    int left;
};

int main(void) {
    struct snack menu[3] = {
        {"사탕", 500, 12},
        {"젤리", 700, 0},
        {"초콜릿 쿠키", 1200, 3}
    };

    for (int i = 0; i < 3; i++) {
        if (menu[i].left == 0) {
            printf("%s: 다 팔렸어요\n", menu[i].name);
        } else {
            printf("%s: %d원, %d개 남음\n", menu[i].name, menu[i].price, menu[i].left);
        }
    }
    return 0;
}
```

```text
사탕: 500원, 12개 남음
젤리: 다 팔렸어요
초콜릿 쿠키: 1200원, 3개 남음
```

`left`는 '남은 것'이라는 뜻이에요. `초콜릿 쿠키`는 한글 다섯 글자에 10칸, 띄어 쓴 자리와 끝 표시에 한 칸씩, 모두 12칸이에요. 20칸이면 넉넉해요.

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

struct guest {
    char name[20];
    int count;
    int paid;
};

int total(const struct guest *list, int people) {
    int sum = 0;

    for (int i = 0; i < people; i++) {
        sum = sum + list[i].paid;
    }
    return sum;
}

int main(void) {
    struct guest list[3] = {
        {"Jiu", 2, 1000},
        {"Minjun", 9, 4500},
        {"Sora", 4, 2000}
    };

    printf("오늘 번 돈은 %d원\n", total(list, 3));
    return 0;
}
```

```text
오늘 번 돈은 7500원
```

배열을 건네면 첫 도시락이 있는 곳만 넘어가니까, 손님 수도 같이 건넸어요. 그런데 `list`에는 도시락이 있는 곳이 들어 있는데 왜 점을 썼을까요? `list[i]`라고 쓰면 이미 찾아가서 꺼낸 **도시락**이라서예요. 읽기만 할 거라 앞에 `const`도 붙였어요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 짝이 되는 값은 **구조체** 하나에 담아요. `struct guest { … };`는 틀이고, 끝에 `;`을 붙여요.
- 도시락을 들고 있으면 점(`first.count`), 있는 곳을 들고 있으면 화살표(`who->count`)로 칸을 골라요.
- `=`를 쓰면 모든 칸이 한꺼번에 베껴져요. `==`로 비교할 수는 없어요.
- 함수가 내 도시락을 고치게 하려면 주소를 건네요.

</div>

손님 도시락까지 갖췄으니 장사가 척척이에요. 그런데 프로그램을 껐다 켜면 오늘 적은 것이 모두 사라져요. 내일도 남아 있게 하려면 어떻게 해야 할까요?
