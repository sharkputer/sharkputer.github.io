---
title: "C언어 처음부터 18편 — 동적 할당: 손님이 몇 명 올지 몰라요"
date: 2027-01-01 21:30:00 +0900
categories: [C언어]
tags: [c, 동적 할당, malloc, free, 메모리 누수]
series: c-from-scratch
series_order: 18
scene: "손님이 몇 명 올지 몰라요"
format: story
audience: 10편의 배열과 13·14편의 포인터를 읽은 사람. 실행하기 전에는 칸 수를 알 수 없어서 malloc을 찾아온 사람
keywords: [C언어 malloc, 동적 할당, free 하는 이유, 메모리 누수, malloc NULL]
description: 칸이 몇 개 필요한지 실행해 봐야 알 때는 창고를 빌려요. malloc으로 빌리고, 빌렸는지 확인하고, free로 돌려주는 차례를 익혀요.
guide: >-
  필요한 만큼 칸을 빌려 쓰고 돌려주는 법을 배워요.
  돌려준 뒤에 이상한 값이 나와서 왔다면 [여기](#돌려준-창고를-열면)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(점원, 창고, 열쇠) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "malloc"
    url: https://en.cppreference.com/w/c/memory/malloc
    note: "빌린 칸에는 처음 값이 없고, 못 빌리면 NULL을 돌려준다는 근거"
  - title: "free"
    url: https://en.cppreference.com/w/c/memory/free
    note: "돌려준 칸을 다시 쓰거나 두 번 돌려주면 안 되고, NULL은 돌려줘도 아무 일이 없다는 근거"
  - title: "Array declaration: Variable-length arrays"
    url: https://en.cppreference.com/w/c/language/array
    note: "대괄호에 변수를 적은 배열의 근거"
---

드디어 가게 문을 열었어요. 손님마다 사탕을 몇 개 샀는지 배열에 적으려고 하는데, 칸을 몇 개 만들어야 할까요? 열 칸을 만들면 열한 번째 손님을 적을 곳이 없어요. 천 칸을 만들면 세 명만 온 날에는 거의 다 남아요.

**먼저 물어보고, 딱 그만큼만 빌리면** 돼요. `rent.c`를 새로 만들어서 실행하고, 물어볼 때마다 `3`, `5`, `2`, `4`를 하나씩 치고 Enter를 눌러 보세요.

{% include pic.html src="/assets/img/c-from-scratch/18/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 rent.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 rent.c로 치고 Enter." %}

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int count;
    int sum = 0;

    printf("손님이 몇 명이에요? ");
    scanf("%d", &count);

    int *candy = malloc(sizeof(int) * count);
    if (candy == NULL) {
        printf("창고를 못 빌렸어요\n");
        return 1;
    }
    for (int i = 0; i < count; i++) {
        printf("%d번 손님은 몇 개? ", i);
        scanf("%d", &candy[i]);
        sum = sum + candy[i];
    }
    printf("모두 %d개 팔았어요\n", sum);
    free(candy);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/18/play/2-1-rent.webp" w=778 h=800 alt="rent.c를 실행한 VS Code. 빨간 상자 1은 터미널에서 손님이 몇 명인지 묻는 말에 3이라고 대답한 줄, 2는 코드의 malloc(sizeof(int) * count), 3은 터미널의 모두 11개 팔았어요다." cap="① 세 명이라고 했더니, ② 세 칸을 빌려서 ③ 모두 더했어요." %}

다시 실행해서 5명이라고 하면 다섯 칸을 빌려요. 코드는 한 글자도 안 고쳤는데 칸 수가 달라져요.

## 창고를 빌려요

컴퓨터에는 프로그램이 필요할 때 빌려 쓸 수 있는 넓은 자리가 있어요. 큰 창고 건물이라고 생각해 보세요. 빌려 주는 점원이 `malloc`(맬록), 돌려받는 점원이 `free`(프리)예요. 둘 다 `stdlib.h`에 있어서, 코드 맨 위에 `#include <stdlib.h>`를 적어야 부를 수 있어요. 이렇게 실행하는 도중에 자리를 빌리는 걸 **동적 할당**이라고 해요.

{% include art.html f="c-from-scratch/18-rent" cap="① 얼마나 빌릴지 말하고 ② 열쇠를 받아서 ③ 쓰고 ④ 돌려줘요." %}

1. `malloc(sizeof(int) * count)` — 얼마나 빌릴지 말해요. `malloc`은 칸이 아니라 **바이트**로 세요. `sizeof(int)`가 `int` 한 칸의 크기인 4바이트니까, 여기에 칸 수를 곱해요. 세 칸이면 4 × 3, 12바이트예요.
2. `int *candy = …` — `malloc`은 빌린 자리의 **첫 칸 주소**를 돌려줘요. 창고 열쇠 같은 거예요. 주소니까 포인터에 넣어요.
3. `candy[i]` — 14편에서 본 것처럼, 첫 칸의 주소만 있으면 배열처럼 쓸 수 있어요.
4. `free(candy)` — 다 썼으면 돌려줘요.

{% include art.html f="c-from-scratch/18-cells" cap="candy에는 빌린 곳의 주소만 있어요. 세 칸은 창고 쪽에 있고요." %}

빌린 칸은 비어 있는 게 아니라, 처음에 **무엇이 들어 있을지 몰라요**. 앞에 쓰던 사람이 남긴 것이 있을 수도 있거든요. 꼭 값을 먼저 넣고 나서 꺼내 쓰세요.

## 못 빌릴 때도 있어요

이번에는 다시 실행해서 손님이 -1명이라고 해 보세요.

{% include shot.html src="/assets/img/c-from-scratch/18/play/3-1-null.webp" w=778 h=800 alt="손님을 -1명이라고 한 화면. 빨간 상자 1은 터미널에서 -1이라고 대답한 줄, 2는 코드의 candy == NULL, 3은 터미널의 창고를 못 빌렸어요다." cap="① -1명이라고 했더니, ② NULL을 받아서 ③ 못 빌렸다고 하고 끝났어요." %}

-1칸이라는 건 없죠. 크기를 셀 때는 음수를 쓰지 않아서, `sizeof(int)`에 -1을 곱하면 **어마어마하게 큰 수**가 돼 버려요. 그만큼 큰 자리는 없으니 못 빌려줘요.

{% include art.html f="c-from-scratch/18-null" cap="자리가 없으면 열쇠 대신 NULL을 줘요." %}

`malloc`은 자리를 못 구하면 `NULL`을 돌려줘요. 13편에서 본, 아무 데도 가리키지 않는다는 표시예요. 확인하지 않고 `candy[0]`을 쓰면 13편처럼 프로그램이 꺼져요. 그래서 빌린 **바로 다음 줄에서** `NULL`인지 꼭 확인해요.

위 코드의 `if (candy == NULL)` 안에 있는 `return 1;`은 프로그램을 여기서 끝내라는 말이에요. `main`이 0을 돌려주면 잘 끝났다는 뜻이고, 다른 숫자를 돌려주면 문제가 있었다는 뜻이에요.

## 돌려준 창고를 열면 {#돌려준-창고를-열면}

열쇠를 돌려줬는데 창고에 다시 들어가면 어떻게 될까요? `rent.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *candy = malloc(sizeof(int) * 3);

    if (candy == NULL) {
        return 1;
    }
    candy[0] = 7;
    printf("%d개\n", candy[0]);
    free(candy);
    printf("%d개\n", candy[0]);
    return 0;
}
```

```text
7개
7개
```

어, 제 컴퓨터에서는 7개가 그대로 나와요. 그럼 괜찮은 걸까요? 빌리는 칸 수만 `3`에서 `100`으로 바꿔서 다시 실행해 보세요.

{% include shot.html src="/assets/img/c-from-scratch/18/play/4-1-big.webp" w=778 h=590 alt="100칸을 빌렸다가 돌려준 뒤에 다시 꺼낸 화면. 빨간 상자 1은 코드의 sizeof(int) * 100, 2는 free(candy), 3은 터미널의 둘째 줄에 나온 엉뚱한 숫자다." cap="① 100칸을 빌려서 ② 돌려준 다음에 꺼냈더니 ③ 이번에는 엉뚱한 숫자예요." %}

이번에는 이상한 숫자가 나왔어요. 실행할 때마다 달라지고요. `1000000`으로 바꾸면 제 컴퓨터에서는 둘째 줄이 나오기 전에 꺼져요. 똑같은 실수인데 결과가 셋 다 달라요. 처음에 7이 나온 건 괜찮아서가 아니라, 아직 아무도 그 자리를 안 치웠을 뿐이에요. 문제 탭을 눌러 보세요.

{% include shot.html src="/assets/img/c-from-scratch/18/play/4-2-warning.webp" w=778 h=590 alt="문제 탭을 연 화면. 빨간 상자 1은 문제 탭, 2는 pointer 'candy' used after 'free'라는 경고 줄이다." cap="① 문제 탭에 ② 돌려준 candy를 또 썼다는 경고가 있어요." %}

{% include art.html f="c-from-scratch/18-after" cap="① 돌려준 창고를 옛 열쇠로 열면 ② 무엇이 들어 있을지 몰라요." %}

`free`는 창고만 돌려받아요. `candy`에 적힌 주소까지 지워 주지는 않아요. 그래서 옛 열쇠로 또 열 수 있는데, 거기는 이제 **내 자리가 아니에요**. 다른 데서 이미 쓰고 있을 수도 있어요. 멀쩡해 보일 때가 있어서 더 찾기 어려운 실수예요. 이번처럼 짧은 코드에서는 번역가가 알아챘지만, 코드가 길어지면 못 보고 지나칠 때도 많아요.

돌려준 다음에도 이어서 할 일이 있다면, 열쇠를 버리는 습관을 들이세요.

```c
    free(candy);
    candy = NULL;
```

이러면 실수로 다시 열어도 엉뚱한 값을 들고 계속 가는 대신 그 자리에서 꺼져서, 어디가 잘못됐는지 찾기 쉬워요. 같은 창고를 두 번 돌려주는 것도 안 되는 일이에요. `candy`를 `NULL`로 바꿔 두면 실수로 `free(candy)`를 또 불러도 아무 일이 없어요.

### 안 돌려주면

반대로 `free`를 잊으면 당장은 아무 일도 없어 보여요. 우리 프로그램처럼 금방 끝나면 Windows가 알아서 모두 거둬 가거든요. 하지만 며칠씩 켜 두는 프로그램이 빌리기만 하고 안 돌려주면, 쓰지도 않는 창고가 계속 쌓여서 컴퓨터가 느려져요. 컴퓨터가 값을 넣어 두는 자리를 메모리라고 부르는데, 그 자리가 조금씩 새어 나간다고 해서 **메모리 누수**라고 해요. `malloc`을 한 번 썼으면 `free`도 한 번, 짝을 맞춰 주세요.

<details markdown="1">
<summary>더 알아보기: 대괄호에 변수를 적으면 안 되나요?</summary>

우리 번역가는 `int candy[count];`처럼 적어도 번역해 주고, 3을 넣으면 잘 돌아가요. 번역을 안 해 주는 번역가도 있고요.

```c
#include <stdio.h>

int main(void) {
    int count;

    printf("손님이 몇 명이에요? ");
    scanf("%d", &count);

    int candy[count];

    for (int i = 0; i < count; i++) {
        candy[i] = 1;
    }
    printf("%d칸을 다 채웠어요\n", count);
    printf("마지막 칸은 %d\n", candy[count - 1]);
    return 0;
}
```

```text
손님이 몇 명이에요? 3
3칸을 다 채웠어요
마지막 칸은 1
```

그런데 1000000을 넣으면 제 컴퓨터에서는 그냥 꺼져요. 이런 배열은 창고가 아니라 함수가 쓰는 **작은 책상** 위에 놓이거든요. 책상이 모자라도 `malloc`처럼 `NULL`로 알려 주지 않아서, 확인할 방법이 없어요. 칸 수를 미리 알 수 없을 때는 `malloc`을 쓰세요.

</details>

<details markdown="1">
<summary>더 알아보기: malloc 앞에 (int *)가 붙어 있어요</summary>

인터넷에서 `(int *)malloc(…)`처럼 적은 코드를 자주 볼 거예요. 돌려받은 주소를 `int *`로 바꾸겠다는 표시예요. C에서는 `candy`에 넣을 때 저절로 바뀌니까 안 붙여도 돼요.

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 손님이 몇 명인지 묻고, 손님마다 산 개수를 받은 다음, **가장 많이 산 손님의 번호**를 찍어 보세요. 4명이 5, 2, 9, 4개를 샀다면 2번이에요. 손님은 한 명 이상 온다고 생각하세요.
2. 영어로 쓴 손님 이름을 받아서 이름에 **꼭 맞는 크기**의 이름표를 빌려 보세요. `Minjun`이면 `Minjun님 이름표는 7칸`이 나와야 해요. 왜 6칸이 아닐까요?

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int count;
    int best = 0;

    printf("손님이 몇 명이에요? ");
    scanf("%d", &count);

    int *candy = malloc(sizeof(int) * count);
    if (candy == NULL) {
        printf("창고를 못 빌렸어요\n");
        return 1;
    }
    for (int i = 0; i < count; i++) {
        printf("%d번 손님은 몇 개? ", i);
        scanf("%d", &candy[i]);
        if (candy[i] > candy[best]) {
            best = i;
        }
    }
    printf("가장 많이 산 손님은 %d번\n", best);
    free(candy);
    return 0;
}
```

```text
손님이 몇 명이에요? 4
0번 손님은 몇 개? 5
1번 손님은 몇 개? 2
2번 손님은 몇 개? 9
3번 손님은 몇 개? 4
가장 많이 산 손님은 2번
```

`best`에는 개수가 아니라 **번호**를 넣어요. 개수는 `candy[best]`로 언제든 꺼내 볼 수 있으니까요.

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char name[100];

    printf("이름이 뭐예요? ");
    scanf("%99s", name);

    char *card = malloc(strlen(name) + 1);
    if (card == NULL) {
        printf("창고를 못 빌렸어요\n");
        return 1;
    }
    strcpy(card, name);
    printf("%s님 이름표는 %d칸\n", card, (int)strlen(card) + 1);
    free(card);
    return 0;
}
```

```text
이름이 뭐예요? Minjun
Minjun님 이름표는 7칸
```

`strlen`은 끝 표시를 빼고 세요. 그래서 1을 더해 끝 표시가 들어갈 칸까지 빌려야 해요. `char` 한 칸은 1바이트라서 `sizeof`를 곱하지 않아도 되고요. `(int)`는 17편에서처럼 `%d`로 찍을 수 있게 붙였어요. `card`는 `char *`지만 벽 글자가 아니라 **빌린 내 칸**을 가리키니까 고쳐 써도 돼요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 칸이 몇 개 필요한지 실행해 봐야 알 때는 `malloc(sizeof(int) * count)`로 빌려요.
- `malloc`은 첫 칸의 주소를 돌려줘요. 못 빌리면 `NULL`이니까, 바로 다음 줄에서 확인해요.
- 다 쓰면 `free`로 돌려줘요. 돌려준 다음에는 다시 쓰면 안 돼요.
- 빌리기와 돌려주기는 짝을 맞춰요. 안 돌려주면 메모리 누수가 생겨요.

</div>

이제 손님이 몇 명이 와도 괜찮아요. 그런데 장사를 하다 보니 손님마다 적을 것이 늘었어요. 이름, 산 개수, 낸 돈까지요. 이름 배열 따로, 개수 배열 따로 만들었더니 이름과 개수가 자꾸 어긋나요.
