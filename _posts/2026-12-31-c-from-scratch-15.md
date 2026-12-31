---
title: "C언어 처음부터 15편 — 포인터와 함수: 이번에는 정말 바꿔 줘요"
date: 2026-12-31 15:10:00 +0900
categories: [C언어]
tags: [c, 포인터, 함수, swap, 주소 전달]
series: c-from-scratch
series_order: 15
scene: "바꿔 줬다던 점원을 다시 불렀어요"
format: story
audience: 8편에서 swap이 안 되는 것을 본 사람. 함수로 변수 값을 바꾸고 싶거나 답을 여러 개 돌려받고 싶어서 찾아온 사람
keywords: [C언어 swap 함수, 포인터 매개변수, 함수로 변수 값 바꾸기, 함수 여러 값 반환, scanf & 이유]
description: 8편에서 사탕을 못 바꿔 준 점원에게 이번에는 주소를 적어 줘요. 답을 두 개 받는 법과, scanf에 & 기호를 붙이던 까닭도 나와요.
guide: >-
  함수에 주소를 건네서, 내 상자를 직접 바꾸게 하는 법을 배워요.
  포인터를 썼는데도 값이 안 바뀌어서 왔다면 [여기](#별을-빼먹으면)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(점원, 상자) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "Function definitions"
    url: https://en.cppreference.com/w/c/language/function_definition
    note: "함수가 받는 값은 베껴서 넘어간다는 근거"
  - title: "Pointer declaration"
    url: https://en.cppreference.com/w/c/language/pointer
    note: "주소를 넘기면 함수가 원래 상자를 바꿀 수 있다는 근거"
  - title: "scanf"
    url: https://en.cppreference.com/w/c/io/fscanf
    note: "scanf가 답을 넣을 상자의 주소를 받는다는 근거"
---

8편의 점원을 기억하세요? 내 사탕 7개와 친구 사탕 3개를 바꿔 달라고 했더니, 바꿨다면서 그대로 돌려줬죠. 그 점원을 다시 불렀어요. 달라진 건 `*`와 `&`뿐이에요. `swap.c`를 새로 만들어서 실행해 보세요.

{% include pic.html src="/assets/img/c-from-scratch/15/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 swap.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 swap.c로 치고 Enter." %}

```c
#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;

    *a = *b;
    *b = temp;
}

int main(void) {
    int me = 7;
    int pal = 3;

    swap(&me, &pal);
    printf("나는 %d개, 친구는 %d개\n", me, pal);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/15/play/2-1-swap.webp" w=778 h=530 alt="swap.c를 실행한 VS Code. 빨간 상자 1은 실행 버튼, 2는 코드의 swap(&me, &pal), 3은 터미널의 나는 3개, 친구는 7개다." cap="① 버튼을 눌렀더니, ② 주소를 건네준 덕분에 ③ 이번에는 정말 바뀌었어요." %}

나는 3개, 친구는 7개. 드디어 바뀌었어요.

## 주문서에 주소를 적었어요

점원은 이번에도 주문서를 베껴 가요. 달라진 건 주문서에 적힌 내용이에요. 8편에서는 `swap(me, pal)`이라서 숫자 7과 3이 적혔어요. 이번에는 `swap(&me, &pal)`이라서 **상자가 있는 곳**이 적혔어요.

{% include art.html f="c-from-scratch/15-note" cap="숫자를 베껴 가면 그만이지만, 주소를 베껴 가면 찾아올 수 있어요." %}

받는 쪽도 바뀌었어요. `int *a`는 `int` 상자의 주소를 받겠다는 뜻이에요. 그래서 `a`에는 `me`의 주소가, `b`에는 `pal`의 주소가 들어 있어요. `*a`는 주소를 따라가서 만나는 상자, 바로 우리 `me`예요.

{% include art.html f="c-from-scratch/15-swap" cap="점원이 우리 상자를 찾아와서, ① ② ③ 차례로 바꿔요." %}

1. `int temp = *a;` — `me` 상자에 든 7을 `temp`에 챙겨 둬요.
2. `*a = *b;` — `pal` 상자에 든 3을 베껴서 `me` 상자에 넣어요.
3. `*b = temp;` — 챙겨 둔 7을 `pal` 상자에 넣어요.

차례는 8편과 똑같아요. 이번에는 점원의 상자가 아니라 우리 상자에서 했을 뿐이에요.

## 별을 빼먹으면 {#별을-빼먹으면}

포인터를 썼는데도 값이 안 바뀔 때가 있어요. 바꾸는 줄에서 `*`를 빼고 `a = b`라고 써 볼게요. 이번 `temp`에는 숫자가 아니라 주소를 챙겨 두니까 `int *temp`라고 만들어요. `swap.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

void swap(int *a, int *b) {
    int *temp = a;

    a = b;
    b = temp;
}

int main(void) {
    int me = 7;
    int pal = 3;

    swap(&me, &pal);
    printf("나는 %d개, 친구는 %d개\n", me, pal);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/15/play/3-1-maps.webp" w=778 h=530 alt="별을 빼고 a = b라고 쓴 코드를 실행한 화면. 빨간 상자 1은 코드의 a = b;, 2는 터미널의 나는 7개, 친구는 3개다." cap="① 별 없이 a = b라고 썼더니 ② 하나도 안 바뀌었어요." %}

8편으로 돌아가 버렸어요. 문제 탭도 조용해요.

{% include art.html f="c-from-scratch/15-maps" cap="주소를 적은 종이만 서로 바꿔 들었어요. 상자에는 손도 안 댔고요." %}

`a`와 `b`는 점원이 베껴 간 주소예요. 별 없이 바꾸면 점원 손에 있는 **주소끼리만** 바뀌어요. 상자에 든 것을 바꾸려면 별을 붙여서 찾아가야 해요.

### &를 빼먹으면

반대로 `swap.c`를 맨 처음 코드로 되돌리고, 부를 때만 `&`를 빼서 `swap(me, pal);`이라고 적으면 번역이 안 돼요.

{% include shot.html src="/assets/img/c-from-scratch/15/play/3-2-noamp.webp" w=778 h=534 alt="& 없이 swap(me, pal)이라고 부른 화면. 빨간 상자 1은 코드의 swap(me, pal), 2는 문제 탭의 passing argument 1 of 'swap' makes pointer from integer without a cast라는 에러다." cap="① &를 빼고 불렀더니 ② 주소가 올 자리에 숫자가 왔다는 에러가 나요." %}

이건 고마운 에러예요. 숫자 7을 주소인 줄 알고 찾아갔다면 프로그램이 꺼졌을 거예요.

## 답을 둘 받기

`return`으로 돌려받는 답은 하나뿐이에요. 사탕을 나눌 때처럼 **몫과 나머지**가 둘 다 필요하면 어떻게 할까요? 답을 넣을 상자 두 개를 미리 만들고, 그 주소를 주문서에 같이 적으면 돼요. 이번에도 `swap.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

void share(int candy, int people, int *each, int *left) {
    *each = candy / people;
    *left = candy % people;
}

int main(void) {
    int each;
    int left;

    share(13, 5, &each, &left);
    printf("%d개씩 나누고 %d개 남아요\n", each, left);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/15/play/4-1-share.webp" w=778 h=490 alt="몫과 나머지를 한 번에 받는 코드를 실행한 화면. 빨간 상자 1은 share를 부를 때 건넨 &each, &left, 2는 터미널의 2개씩 나누고 3개 남아요다." cap="① 답을 넣을 상자 둘의 주소를 건넸더니 ② 답이 둘 다 들어 있어요." %}

{% include art.html f="c-from-scratch/15-two" cap="① 답을 넣을 상자의 주소를 적어 주면 ② 몫을 넣고 ③ 나머지도 넣어 줘요." %}

`main`의 `each`는 답을 넣을 상자이고, `share`의 `each`는 그 상자의 주소예요. 9편에서 본 것처럼, 이름이 같아도 다른 상자예요.

그런데 `&each`, 어디서 본 모습 아닌가요? `scanf("%d", &candy)`예요. `scanf`도 함수라서, 대답을 우리 상자에 넣어 주려면 상자가 어디 있는지 알아야 해요. 3편부터 궁금했던 `&`가 이 일을 하고 있었어요.

그럼 언제 주소를 건넬까요?

- 함수가 **내 상자를 바꿔야** 할 때(`swap`, `scanf`)
- 답을 **둘 이상** 받고 싶을 때(`share`)
- **배열**을 건넬 때. 14편에서 본 것처럼 저절로 주소가 넘어가요.

숫자를 보기만 하면 되는 일이라면 8편처럼 그냥 건네세요. 내 상자가 바뀔 걱정이 없으니까요.

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 사탕을 옮겨 주는 함수 `give`를 만들어 보세요. `give(&me, &pal, 2)`라고 부르면 내 사탕 두 개가 친구에게 가요. 7개와 3개로 시작하면 둘 다 5개가 돼요.
2. 일주일 치 사탕에서 가장 적은 개수와 가장 많은 개수를 **한 번에** 알려 주는 함수 `range`를 만들어 보세요. 배열과 칸 수, 답을 넣을 상자 두 개의 주소까지 네 가지를 건네요. `{3, 5, 2, 7, 4, 6, 1}`이면 1개와 7개가 나와야 해요.

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

void give(int *from, int *to, int count) {
    *from = *from - count;
    *to = *to + count;
}

int main(void) {
    int me = 7;
    int pal = 3;

    give(&me, &pal, 2);
    printf("나는 %d개, 친구는 %d개\n", me, pal);
    return 0;
}
```

```text
나는 5개, 친구는 5개
```

2는 보기만 하면 되니까 주소가 아니라 숫자로 건넸어요.

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

void range(int *candy, int count, int *min, int *max) {
    *min = candy[0];
    *max = candy[0];
    for (int i = 1; i < count; i++) {
        if (candy[i] < *min) {
            *min = candy[i];
        }
        if (candy[i] > *max) {
            *max = candy[i];
        }
    }
}

int main(void) {
    int candy[7] = {3, 5, 2, 7, 4, 6, 1};
    int min;
    int max;

    range(candy, 7, &min, &max);
    printf("가장 적은 날 %d개, 가장 많은 날 %d개\n", min, max);
    return 0;
}
```

```text
가장 적은 날 1개, 가장 많은 날 7개
```

`candy`에는 `&`를 안 붙였어요. 배열을 건네면 첫 칸의 주소가 저절로 넘어가니까요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 함수에 주소를 건네면, 함수가 내 상자를 찾아와서 바꿀 수 있어요.
- 부를 때는 `&`로 주소를 건네고, 받을 때는 `int *a`로 받고, 쓸 때는 `*a`로 찾아가요.
- 별을 빼면 주소끼리만 바뀌고 상자는 그대로예요.
- 답이 둘 이상이면, 답을 넣을 상자의 주소를 건네요. `scanf`의 `&`도 같은 까닭이에요.

</div>

3편과 8편에서 미뤄 둔 수수께끼가 다 풀렸어요. 이제 가게 간판을 고치러 가 볼까요? 간판 글자를 딱 한 글자 바꿨을 뿐인데, 프로그램이 꺼져요.
