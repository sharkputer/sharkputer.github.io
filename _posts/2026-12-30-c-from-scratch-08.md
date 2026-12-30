---
title: "C언어 처음부터 8편 — 함수: 바꿔 줬다는데 그대로예요"
date: 2026-12-30 13:05:00 +0900
categories: [C언어]
tags: [c, 함수, return, 매개변수, void]
series: c-from-scratch
series_order: 8
scene: "사탕을 바꿔 줬다는데 그대로예요"
format: story
audience: 7편까지 따라온 사람. swap 함수를 만들었는데 값이 안 바뀌거나 implicit declaration 에러가 나서 찾아온 사람
keywords: [C언어 함수, return, 매개변수, swap 함수 안 바뀜, implicit declaration of function]
description: 자주 하는 일에 이름을 붙여 점원에게 맡겨요. 점원이 사탕을 바꿔도 내 사탕은 왜 그대로인지 알아봐요.
guide: >-
  내 손으로 함수를 만들어서 일을 맡겨 보고, 함수가 할 수 없는 일도 하나 겪어 봐요.
  값이 안 바뀌어서 왔다면 [여기](#바꿔-줬다는데)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
history:
  - version: "1"
    date: 2026-12-30
    note: 처음 공개
    env: Windows 11 · VS Code 1.151.0 · C/C++ 확장 1.35.6 · MSYS2 gcc 16.2.0(Rev7)
made:
  tool: Claude Code 2.1.358(Hide), Antigravity 1.6.5(검토, 그림)
  ai:
    - model: opus-5.6-xhigh
      did: 글 쓰기, 비유 그림 구성하기(종이, 말풍선, 화살표, 배치), VS Code에서 버튼으로 실행해 화면 찍기
    - model: gemini-image
      did: 비유 그림에 나오는 캐릭터와 물건(사람, 점원, 상자, 사탕) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "Function declarations"
    url: https://en.cppreference.com/w/c/language/function_declaration
    note: "함수를 부르기 전에 한 줄로 먼저 알려 준다는 근거"
  - title: "Function call operator"
    url: https://en.cppreference.com/w/c/language/operator_other
    note: "건넨 값이 함수 쪽 상자에 복사된다는 근거"
---

사탕 가게에 점원을 한 명 뽑았어요. 첫 일은 간단해요. 내 사탕 7개와 친구 사탕 3개를 서로 바꿔 주는 거예요. 그런데 점원은 바꿨다는데, 우리 손에 든 사탕은 그대로예요.

{% include art.html f="c-from-scratch/08-swap" cap="점원은 분명히 바꿨대요. 그런데 왜 그대로죠?" %}

점원이 거짓말을 하는 건 아니에요. 까닭을 알려면 점원에게 일을 맡기는 법부터 알아야 해요.

## 점원 뽑기

`printf`도 사실은 누가 미리 만들어 둔 점원이에요. 우리는 이름을 부르고 괄호 안에 찍을 내용을 적어 건넸죠. 이번에는 점원을 직접 만들어 볼게요. 맡길 일은 '사탕을 여럿이 나누면 한 사람에 몇 개인지 계산하기'예요. `share.c`를 새로 만들어요.

{% include pic.html src="/assets/img/c-from-scratch/08/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 share.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 share.c로 치고 Enter." %}

```c
#include <stdio.h>

int share(int candy, int people) {
    return candy / people;
}

int main(void) {
    printf("한 사람에 %d개씩\n", share(12, 5));
    printf("한 사람에 %d개씩\n", share(30, 4));
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/08/play/2-1-share.webp" w=778 h=428 alt="share.c를 실행한 VS Code. 빨간 상자 1은 실행 버튼, 2는 코드의 share(12, 5), 3은 터미널의 한 사람에 2개씩이다." cap="① 버튼을 누르면 ② share에게 12와 5를 건네고 ③ 돌려받은 2를 찍어요." %}

이렇게 이름을 붙여서 일을 맡기는 점원을 **함수**라고 해요. `main` 위에 새로 생긴 세 줄이 `share`라는 점원이 할 일을 적은 거예요.

{% include art.html f="c-from-scratch/08-clerk" cap="① 주문서를 받아서 ② 계산하고 ③ 답을 돌려줘요." %}

- `int candy, int people` — 점원이 받을 **주문서**예요. 부를 때 건넨 `12`와 `5`가 차례대로 `candy`와 `people`에 들어가요.
- `return` — 일을 마치고 **돌려주는 답**이에요. `return`을 만나면 점원의 일은 거기서 끝나요.
- 맨 앞의 `int` — 돌려주는 답이 `int`, 그러니까 통째로 된 숫자라는 뜻이에요.

`share(12, 5)`라고 쓴 자리에 답 `2`가 들어온다고 생각하면 돼요. 나누는 법은 한 번만 적었는데 두 번이나 시켰죠. 나중에 계산하는 법이 바뀌어도 한 군데만 고치면 돼요.

그러고 보니 `main`도 생김새가 똑같아요. 맞아요, `main`도 함수예요. 프로그램이 시작되면 제일 먼저 불리는 점원이에요.

## 점원을 아래에 적으면

`share` 세 줄을 잘라서 `main` 아래로 옮기고 실행해 보세요. 차례만 바꿨을 뿐인데 실행이 안 돼요.

{% include shot.html src="/assets/img/c-from-scratch/08/play/3-1-below.webp" w=778 h=392 alt="share 함수를 main 아래로 옮기고 실행한 화면. 빨간 상자 1은 코드의 share(12, 5), 2는 문제 탭의 implicit declaration of function share다." cap="① 여기서 막혔어요. ② share라는 함수를 미리 알려 준 적이 없다는 말이에요." %}

번역가 gcc는 코드를 위에서 아래로 읽어요. `share(12, 5)`를 만났을 때는 아직 `share`가 누군지 몰라요. 그래서 함수는 **부르는 곳보다 위에** 적어요. 예전 gcc는 경고만 하고 넘어가기도 했는데, 지금은 이렇게 막아 줘요.

꼭 아래에 적고 싶다면, `#include` 바로 밑에 "이런 점원이 있어요" 하고 한 줄로 먼저 알려 주세요. 할 일을 적은 `{ … }`를 통째로 빼고 `;`로 끝내면 돼요. 이 한 줄을 넣고 다시 실행하면 잘 돼요.

```c
int share(int candy, int people);
```

## 바꿔 줬다는데 {#바꿔-줬다는데}

이제 처음의 그 점원을 만들어 볼게요. 두 상자의 값을 바꾸려면 빈 상자가 하나 더 필요해요. 주스가 든 두 컵의 내용물을 바꿀 때 빈 컵이 하나 있어야 하는 것처럼요.

{% include art.html f="c-from-scratch/08-temp" cap="① 잠깐 옮겨 두고 ② 덮어쓰고 ③ 옮겨 둔 걸 넣어요." %}

`share.c`를 통째로 이걸로 바꾸고 실행해 보세요. 맨 앞의 `void`는 "돌려줄 답이 없어요"라는 뜻이에요. 그래서 `return`도 없어요.

```c
#include <stdio.h>

void swap(int a, int b) {
    int temp = a;

    a = b;
    b = temp;
    printf("점원: 바꿨어요! a는 %d, b는 %d\n", a, b);
}

int main(void) {
    int me = 7;
    int pal = 3;

    swap(me, pal);
    printf("나는 %d개, 친구는 %d개\n", me, pal);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/08/play/4-1-swap.webp" w=778 h=548 alt="swap 함수를 실행한 화면. 빨간 상자 1은 코드의 swap(me, pal), 2는 점원: 바꿨어요! a는 3, b는 7, 3은 나는 7개, 친구는 3개다." cap="① 점원을 불렀더니 ② 점원 쪽은 정말 바뀌었어요. ③ 그런데 우리는 그대로예요." %}

점원의 말은 사실이었어요. `a`는 3, `b`는 7로 바뀌었어요. 다만 `a`와 `b`는 **점원의 상자**예요.

{% include art.html f="c-from-scratch/08-copy" cap="점원은 ① 숫자를 베껴 가서 ② 자기 상자끼리만 바꿨어요." %}

`swap(me, pal)`이라고 부르면 상자를 통째로 건네는 게 아니에요. 상자 안의 숫자 7과 3을 **베껴 적은 주문서**를 건네요. 점원이 받은 숫자로 무엇을 하든 우리 상자는 그대로예요.

답답해 보여도 좋은 점이 있어요. 점원에게 일을 맡겨도 내 상자가 몰래 바뀔 걱정이 없거든요.

## 답을 받아서 넣기

그럼 점원에게는 바꾸는 일을 못 맡길까요? 하나를 바꾸는 건 쉬워요. **돌려준 답을 내가 상자에 넣으면** 돼요. `share.c`를 통째로 이걸로 바꿔서 실행해 보세요.

```c
#include <stdio.h>

int one_more(int candy) {
    return candy + 1;
}

int main(void) {
    int me = 7;

    one_more(me);
    printf("%d개\n", me);

    me = one_more(me);
    printf("%d개\n", me);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/08/play/5-1-more.webp" w=778 h=528 alt="one_more 함수를 두 번 부른 화면. 빨간 상자 1은 코드의 one_more(me), 2는 7개, 3은 me = one_more(me), 4는 8개다." cap="① 부르기만 하면 ② 그대로 7개, ③ 답을 받아 넣으면 ④ 8개예요." %}

첫 번째는 답을 돌려받고도 아무 데도 안 넣었어요. 그래서 그대로예요. 두 번째는 답을 `me`에 넣었으니 8이 됐어요.

그런데 `return`으로 돌려주는 답은 하나뿐이에요. 두 상자를 한꺼번에 바꾸려면, 숫자 대신 **상자가 있는 곳**을 적은 주문서를 건네야 해요. 3편의 `scanf`에서 `&`를 붙인 게 바로 그거였어요. 상자가 있는 곳을 다루는 법은 나중에 따로 배워요. 그때 이 점원에게 다시 시켜 볼게요.

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 사탕을 나누고 **남는 개수**를 돌려주는 함수 `left`를 만들어 보세요. `left(12, 5)`는 2예요.
2. 6편에서 만든 '제대로 대답할 때까지 다시 묻기'를 함수 `ask_people`로 옮겨 보세요. 0명이나 그보다 적으면 다시 묻고, 제대로 된 수면 그 수를 돌려줘요. 건넬 것이 없는 함수는 만들 때 괄호 안에 `void`라고 쓰고, 부를 때는 `ask_people()`처럼 비워 둬요.

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

int left(int candy, int people) {
    return candy % people;
}

int main(void) {
    printf("%d개 남아요\n", left(12, 5));
    printf("%d개 남아요\n", left(30, 4));
    return 0;
}
```

```text
2개 남아요
2개 남아요
```

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

int ask_people(void) {
    int people = 0;

    while (people <= 0) {
        printf("몇 명이 나눠요? ");
        scanf("%d", &people);
    }
    return people;
}

int main(void) {
    int people = ask_people();

    printf("한 사람에 %d개씩\n", 12 / people);
    return 0;
}
```

`0`, `5`를 차례로 대답하면 이렇게 나와요.

```text
몇 명이 나눠요? 0
몇 명이 나눠요? 5
한 사람에 2개씩
```

`main`이 짧아졌죠? 묻는 일은 점원이 알아서 하고, `main`은 제대로 된 답만 받아요. `ask_people` 안에도 `people`이 있고 `main`에도 `people`이 있는데, 둘은 다른 상자예요. 이 이야기는 다음 편에서 해요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 함수는 이름을 붙여서 일을 맡기는 점원이에요. `이름(건넬 값)`으로 불러요.
- `return`은 답을 돌려주고 일을 끝내요. 돌려줄 답이 없으면 `void`라고 써요.
- 함수는 부르는 곳보다 위에 적거나, 한 줄로 먼저 알려 줘요.
- 건넨 값은 베껴서 가요. 함수 안에서 바꿔도 내 상자는 그대로예요. 바꾸고 싶으면 답을 받아서 넣어요.

</div>

점원의 상자는 일이 끝나면 어떻게 될까요? 다음에는 점원에게 손님을 세어 달라고 할 거예요. 그런데 손님이 몇 명이 와도 1명이래요.
