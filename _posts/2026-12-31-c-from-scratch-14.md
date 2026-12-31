---
title: "C언어 처음부터 14편 — 포인터와 배열: 일주일 사탕이 8개래요"
date: 2026-12-31 15:05:00 +0900
categories: [C언어]
tags: [c, 포인터, 배열, sizeof, 함수에 배열 넘기기]
series: c-from-scratch
series_order: 14
scene: "일주일 사탕을 맡겼더니 8개래요"
format: story
audience: 10편의 배열과 13편의 포인터를 읽은 사람. 함수에 배열을 넘겼더니 sizeof가 이상한 값을 내서 찾아온 사람
keywords: [C언어 배열 포인터, 함수에 배열 넘기기, sizeof 배열 크기, sizeof 8, 배열 이름 주소]
description: 배열을 함수에 맡기면 왜 크기를 못 재는지 봐요. 배열 번호가 0부터인 까닭과, 이름을 받을 때 & 기호가 없던 까닭도 풀려요.
guide: >-
  배열을 함수에 건네면 무엇이 넘어가는지, 포인터로 칸 사이를 걷는 법을 배워요.
  함수 안에서 잰 배열 크기가 이상해서 왔다면 [여기](#모두-8개래요)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
history:
  - version: "1"
    date: 2026-12-31
    note: 처음 공개
    env: Windows 11 · VS Code 1.151.0 · C/C++ 확장 1.35.6 · MSYS2 gcc 16.2.0(Rev7)
made:
  tool: Claude Code 2.1.358(Hide), Antigravity 1.6.5(검토, 그림)
  ai:
    - model: opus-5.6-xhigh
      did: 글 쓰기, 비유 그림 구성하기(종이, 말풍선, 화살표, 번호, 배치), VS Code에서 버튼으로 실행해 화면 찍기
    - model: gemini-image
      did: 비유 그림에 나오는 캐릭터와 물건(점원, 핀) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "Array declaration: Array to pointer conversion"
    url: https://en.cppreference.com/w/c/language/array
    note: "배열 이름은 대부분 첫 칸의 주소로 바뀌고, 함수의 배열 매개변수는 포인터라는 근거"
  - title: "sizeof operator"
    url: https://en.cppreference.com/w/c/language/sizeof
    note: "배열은 전체 크기를, 포인터는 주소의 크기를 잰다는 근거"
  - title: "Arithmetic operators: Pointer arithmetic"
    url: https://en.cppreference.com/w/c/language/operator_arithmetic
    note: "포인터에 1을 더하면 한 칸 옆을 가리킨다는 근거"
---

10편에서 일주일 동안 먹은 사탕을 더했어요. 이번에는 더하는 일을 점원에게 맡길 거예요. 칸이 몇 개인지도 컴퓨터가 알아서 세면 좋겠죠? `total.c`를 새로 만들어서, 세는 법부터 볼게요.

{% include pic.html src="/assets/img/c-from-scratch/14/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 total.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 total.c로 치고 Enter." %}

```c
#include <stdio.h>

int main(void) {
    int candy[7] = {3, 5, 2, 7, 4, 6, 1};
    int count = sizeof(candy) / sizeof(candy[0]);

    printf("칸이 %d개\n", count);
    return 0;
}
```

```text
칸이 7개
```

`sizeof`는 크기를 재 줘요. 단위는 **바이트**예요. 우리 컴퓨터에서 `int` 한 칸은 4바이트, `candy` 전체는 일곱 칸이라 28바이트예요. 28을 4로 나누면 7. 칸이 몇 개로 바뀌어도 알아서 세니까 편해요.

## 모두 8개래요 {#모두-8개래요}

이 계산을 점원 `total`에게 통째로 맡겨요. `total.c`를 이걸로 바꾸고 실행해 보세요. 답은 10편에서 본 28개여야 해요.

```c
#include <stdio.h>

int total(int candy[]) {
    int count = sizeof(candy) / sizeof(candy[0]);
    int sum = 0;

    for (int i = 0; i < count; i++) {
        sum = sum + candy[i];
    }
    return sum;
}

int main(void) {
    int candy[7] = {3, 5, 2, 7, 4, 6, 1};

    printf("모두 %d개\n", total(candy));
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/14/play/2-1-bad.webp" w=778 h=570 alt="total.c를 실행한 VS Code. 빨간 상자 1은 실행 버튼, 2는 total 함수 안의 sizeof(candy) / sizeof(candy[0]), 3은 터미널의 모두 8개다." cap="① 버튼을 눌렀더니, ② 점원이 칸을 세는 데서 틀려서 ③ 8개라고 해요." %}

아까와 똑같은 계산인데 틀렸어요. 문제 탭을 눌러 보세요.

{% include shot.html src="/assets/img/c-from-scratch/14/play/2-2-warning.webp" w=778 h=552 alt="문제 탭을 연 화면. 빨간 상자 1은 문제 탭, 2는 'sizeof' on array function parameter 'candy' will return size of 'int *'라는 경고 줄이다." cap="① 문제 탭에 ② 점원이 잰 건 배열이 아니라 주소의 크기라는 경고가 있어요." %}

쪽지에 적힌 `int *`는 13편에서 본 '주소를 담는 상자'죠. 점원이 받은 `candy`는 칸막이 상자가 아니라 **주소**였어요.

{% include art.html f="c-from-scratch/14-paper" cap="① 첫 칸 주소만 적어서 ② 건네니까 ③ 점원은 몇 칸인지 몰라요." %}

1. 함수에 배열을 건네면 일곱 칸을 다 베끼지 않아요. **첫 칸의 주소만** 주문서에 적어요.
2. 그 주문서를 점원에게 건네요.
3. 점원은 첫 칸이 어디 있는지만 알아요. 칸이 몇 개인지는 어디에도 안 적혀 있어요.

그래서 점원의 `sizeof(candy)`는 주소 하나의 크기인 8바이트가 나와요. 8을 4로 나누니 두 칸. 앞의 두 칸 3과 5만 더해서 사탕이 8개가 된 거예요.

{% include art.html f="c-from-scratch/14-size" cap="같은 sizeof인데, 점원은 주소의 크기를 쟀어요." %}

## 칸 수도 같이 적어 줘요

고치는 법은 간단해요. 칸이 몇 개인지도 주문서에 적어 주면 돼요. `total.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int total(int *candy, int count) {
    int sum = 0;

    for (int i = 0; i < count; i++) {
        sum = sum + candy[i];
    }
    return sum;
}

int main(void) {
    int candy[7] = {3, 5, 2, 7, 4, 6, 1};

    printf("모두 %d개\n", total(candy, 7));
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/14/play/3-1-total.webp" w=778 h=550 alt="칸 수를 같이 건넨 코드를 실행한 화면. 빨간 상자 1은 int *candy, int count, 2는 total(candy, 7), 3은 터미널의 모두 28개다." cap="① 주소와 칸 수를 받기로 하고 ② 7을 같이 건넸더니 ③ 28개, 제대로 나왔어요." %}

{% include art.html f="c-from-scratch/14-give" cap="주소와 칸 수, 둘 다 있어야 일을 할 수 있어요." %}

여기서는 `7`이라고 바로 적었지만, `main`에서 `sizeof`로 센 칸 수를 건네도 돼요.

받는 쪽도 `int candy[]` 대신 `int *candy`라고 적었어요. 함수가 받을 때는 **둘이 똑같은 뜻**이에요. 앞의 것은 배열처럼 보여서 속기 쉬울 뿐이죠.

## 배열 이름은 첫 칸의 주소

점원이 받은 건 주소인데, 어떻게 `candy[i]`라고 쓸 수 있을까요? 배열 이름과 첫 칸의 주소를 찍어 볼게요. `total.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    int candy[7] = {3, 5, 2, 7, 4, 6, 1};

    printf("%p\n", (void *)candy);
    printf("%p\n", (void *)&candy[0]);
    return 0;
}
```

```text
00000053EEFFF7F0
00000053EEFFF7F0
```

여러분 화면의 주소는 다르겠지만, 두 줄은 서로 똑같을 거예요. `sizeof`로 잴 때를 빼면, **배열 이름만 적었을 때 첫 칸의 주소**가 돼요. 주소니까 13편의 지도처럼 따라갈 수 있어요. 이번에는 상자에 꽂은 핀이라고 생각해서 `pin`이라고 부를게요. `total.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    int candy[7] = {3, 5, 2, 7, 4, 6, 1};
    int *pin = candy;

    printf("%d개\n", *pin);
    printf("%d개\n", *(pin + 1));
    printf("%d개\n", *(pin + 2));
    printf("%d개\n", pin[2]);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/14/play/4-1-step.webp" w=778 h=524 alt="핀으로 칸을 걸어가는 코드를 실행한 화면. 빨간 상자 1은 *pin, 2는 터미널의 3개, 3은 *(pin + 1), 4는 터미널의 5개다." cap="① 핀을 꽂은 첫 칸은 ② 3개, ③ 한 칸 옆은 ④ 5개예요." %}

{% include art.html f="c-from-scratch/14-step" cap="① 첫 칸에서 ② 한 칸 옆, ③ 두 칸 옆으로 걸어가요." %}

1. `*pin` — 핀이 꽂힌 첫 칸이에요.
2. `*(pin + 1)` — 한 칸 옆이에요. 번지수가 1 늘어나는 게 아니라, `int` **한 칸만큼**(4바이트) 옆으로 가요. 괄호를 빼고 `*pin + 1`이라고 쓰면 첫 칸의 3에 1을 더한 4가 되니까 조심하세요.
3. `*(pin + 2)` — 두 칸 옆이에요. 마지막 줄의 `pin[2]`와 답이 같죠? 사실 `pin[2]`는 `*(pin + 2)`를 짧게 쓴 거예요.

그래서 앞에서 미뤄 둔 궁금증 세 개가 한꺼번에 풀려요.

- **번호는 왜 0부터일까(10편)?** 첫 칸은 0칸 옆이니까요.
- **`candy[7]`은 왜 아무 말이 없었을까(10편)?** 첫 칸에서 일곱 칸 옆으로 걸어가라는 말일 뿐이에요. C는 거기가 남의 자리인지 따로 확인해 주지 않아요.
- **`scanf("%19s", name)`에는 왜 `&`가 없을까(11편)?** `name`이라고만 적어도 첫 칸의 주소가 되니까요.

<details markdown="1">
<summary>더 알아보기: 극장 자리표를 건네려면</summary>

12편의 2차원 배열도 함수에 건넬 수 있어요. 이때는 `int seat[][4]`처럼 앞은 비워 두더라도, **한 줄이 몇 칸인지**(4)는 꼭 적어야 해요. 그래야 다음 줄이 어디서 시작하는지 알 수 있어요.

```c
#include <stdio.h>

int count_empty(int seat[][4], int rows) {
    int empty = 0;

    for (int row = 0; row < rows; row++) {
        for (int col = 0; col < 4; col++) {
            if (seat[row][col] == 0) {
                empty++;
            }
        }
    }
    return empty;
}

int main(void) {
    int seat[3][4] = {
        {1, 0, 0, 1},
        {0, 1, 1, 0},
        {0, 0, 0, 1}
    };

    printf("빈자리 %d개\n", count_empty(seat, 3));
    return 0;
}
```

```text
빈자리 7개
```

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 가장 많이 먹은 날에 **사탕을 몇 개** 먹었는지 돌려주는 함수 `most`를 만들어 보세요. 앞의 `candy`를 건네면 `most(candy, 7)`은 7이에요.
2. 모든 칸에 사탕을 하나씩 더 넣어 주는 함수 `add_one`을 만들어 보세요. 돌려주는 답은 없어요(`void`). 3, 5, 2가 든 세 칸짜리 상자를 맡기면 어떻게 될까요?

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

int most(int *candy, int count) {
    int best = candy[0];

    for (int i = 1; i < count; i++) {
        if (candy[i] > best) {
            best = candy[i];
        }
    }
    return best;
}

int main(void) {
    int candy[7] = {3, 5, 2, 7, 4, 6, 1};

    printf("가장 많이 먹은 날은 %d개\n", most(candy, 7));
    return 0;
}
```

```text
가장 많이 먹은 날은 7개
```

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

void add_one(int *candy, int count) {
    for (int i = 0; i < count; i++) {
        candy[i]++;
    }
}

int main(void) {
    int candy[3] = {3, 5, 2};

    add_one(candy, 3);
    printf("%d %d %d\n", candy[0], candy[1], candy[2]);
    return 0;
}
```

```text
4 6 3
```

`candy[i]++`는 그 칸에 든 숫자를 1 늘려요. 돌려받은 답이 없는데도 우리 상자가 바뀌었어요. 점원이 주소를 보고 **우리 상자를 직접 찾아왔기** 때문이에요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 배열을 함수에 건네면 첫 칸의 주소만 넘어가요. 칸 수는 따로 건네요.
- 함수가 건네받은 배열은 `sizeof`로 칸 수를 셀 수 없어요. 배열을 만든 곳에서 세요.
- `sizeof`로 잴 때를 빼면, 배열 이름만 적었을 때 첫 칸의 주소가 돼요.
- 포인터 `pin`이 첫 칸을 가리키면 `pin + 1`은 한 칸 옆의 주소예요. `pin[2]`와 `*(pin + 2)`는 같은 말이에요.

</div>

해 보기 2번에서 점원이 우리 상자를 바꿨어요. 8편에서는 아무리 해도 못 했던 일이죠. 다음에는 8편의 점원을 다시 불러서, 나와 친구의 사탕을 정말로 바꿔 볼게요.
