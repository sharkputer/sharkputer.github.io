---
title: "C언어 처음부터 6편 — 반복문: 사탕 100개 세기"
date: 2026-12-30 12:50:00 +0900
categories: [C언어]
tags: [c, for, while, 반복문, 무한 반복]
series: c-from-scratch
series_order: 6
scene: "사탕 100개를 언제 다 세죠?"
format: story
audience: 5편에서 갈림길을 만들어 본 사람. for문이 한 번만 돌거나 프로그램이 멈추지 않아서 찾아온 사람
keywords: [C언어 반복문, for문, while문, for문 세미콜론, 무한 반복 멈추기]
description: printf를 100번 쓰지 않고 사탕 100개를 세요. 헛도는 for와 멈추지 않는 while도 일부러 만들어 봐요.
guide: >-
  같은 일을 여러 번 시키는 법을 배우고, 반복이 헛돌거나 안 멈출 때 어떻게 하는지 직접 겪어 봐요.
  프로그램이 안 멈춰서 왔다면 [여기](#안-멈춰요)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
history:
  - version: "1.1"
    date: 2026-12-30
    note: 비유 그림에 동작 순서 번호를 붙이고, for가 도는 차례를 번호에 맞춰 풀어 씀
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
      did: 비유 그림에 나오는 캐릭터와 물건(사람, 컴퓨터, 깃발, 사탕) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "for loop"
    url: https://en.cppreference.com/w/c/language/for
    note: "for가 도는 차례의 근거"
  - title: "while loop"
    url: https://en.cppreference.com/w/c/language/while
    note: "돌기 전에 먼저 묻는다는 근거"
---

사탕이 100개 생겼어요. 하나씩 소리 내어 세어 볼까요? "1개, 2개, 3개…" 컴퓨터에게 시키려면 지금까지 배운 걸로는 이렇게 써야 해요.

{% include art.html f="c-from-scratch/06-lines" cap="여섯 줄 썼는데 아직 아흔네 줄 남았어요." %}

이걸 100줄이나 쓸 수는 없죠. 다행히 컴퓨터가 제일 잘하는 일이 **같은 일을 지치지 않고 되풀이하는 것**이에요.

## 운동장 돌기

`count.c`를 새로 만들어서 다섯 개까지만 먼저 세어 봐요.

{% include pic.html src="/assets/img/c-from-scratch/06/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 count.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 count.c로 치고 Enter." %}

```c
#include <stdio.h>

int main(void) {
    int i;

    for (i = 1; i <= 5; i++) {
        printf("%d개\n", i);
    }
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/06/play/2-1-count.webp" w=778 h=442 alt="count.c를 실행한 VS Code. 빨간 상자 1은 실행 버튼, 2는 터미널의 첫 줄 1개, 3은 마지막 줄 5개다." cap="① 버튼을 눌렀더니, printf는 한 줄인데 ② 1개부터 ③ 5개까지 다섯 줄이 나왔어요." %}

새로 나온 `for` 줄이 복잡해 보이죠? 운동장을 도는 달리기라고 생각하면 돼요. 괄호 안은 세미콜론 두 개로 나뉜 **세 칸**이에요.

{% include art.html f="c-from-scratch/06-track" cap="①에서 한 번 출발하고, 그다음부터는 ② → ③ → ④를 되풀이해요." %}

그림의 번호 차례대로 볼게요. 괄호 안의 세 칸은 1번, 2번, 4번이에요.

1. `i = 1` — 출발할 때 **딱 한 번** 해요. `i`는 몇 바퀴째인지 세는 상자예요.
2. `i <= 5` — 한 바퀴 돌기 전마다 물어봐요. 맞으면 3번으로 가고, 아니면 운동장을 나가요.
3. 중괄호 안의 일 — 여기서는 `printf`예요.
4. `i++` — 한 바퀴를 마칠 때마다 해요. `i = i + 1`을 짧게 쓴 거예요. 그리고 **2번으로 돌아가요.**

`i`가 6이 되면 `6 <= 5`는 틀리니까 거기서 끝나요. 그래서 다섯 바퀴예요.

### 이제 100개

`i <= 5`의 `5`를 `100`으로 바꾸고 ▷를 눌러 보세요. 숫자 하나 고쳤을 뿐인데 100줄이 순식간에 지나가요. 1000으로 바꿔도 코드는 한 줄도 안 늘어요.

거꾸로 셀 수도 있어요. 5에서 출발해서, 1 이상인 동안, 하나씩 **빼면** 돼요. `i = i - 1`을 짧게 쓴 게 `i--`예요. `for` 줄을 이렇게 바꾸고 실행해 보세요.

```c
    for (i = 5; i >= 1; i--) {
        printf("%d개\n", i);
    }
```

```text
5개
4개
3개
2개
1개
```

## 빈손으로 다섯 바퀴

`for` 줄 끝에 세미콜론을 하나 붙여 볼게요. 줄 끝마다 `;`를 붙이다 보면 손이 저절로 붙여 버리는 자리예요. `for` 줄을 처음의 1부터 5까지 세던 모양으로 돌리고, 끝에 `;`만 더해요.

```c
    for (i = 1; i <= 5; i++); {
        printf("%d개\n", i);
    }
```

몇 줄이 나올까요? 맞혀 보고 실행하세요.

{% include shot.html src="/assets/img/c-from-scratch/06/play/3-1-semi.webp" w=778 h=410 alt="for 줄 끝에 세미콜론을 붙이고 실행한 화면. 빨간 상자 1은 코드의 i++); 부분, 2는 터미널에 하나만 나온 6개다." cap="① 세미콜론 하나 때문에 ② '6개' 한 줄만 나왔어요." %}

다섯 줄도 아니고, 1개도 아니고, 6개요. 세미콜론은 "여기서 끝"이라는 뜻이에요. 그래서 컴퓨터는 **할 일이 아무것도 없는 바퀴**를 다섯 번 돌았어요.

{% include art.html f="c-from-scratch/06-empty" cap="①에서 다섯 바퀴를 다 돌고 나서야, 중괄호 안은 ③에서 그냥 한 번 했어요." %}

다 돌고 나왔을 때 `i`는 6이에요. `for`는 세미콜론에서 이미 끝났으니, 뒤에 남은 중괄호 안은 `for`와 상관없이 한 번만 해요. 그래서 6이 한 번 나온 거예요. 문제 탭에 이런 쪽지도 있어요.

{% include pic.html src="/assets/img/c-from-scratch/06/play/3-2-warning.webp" w=778 h=392 t="쪽지가 있는 곳" alt="문제 탭을 연 VS Code. 빨간 상자 1은 숫자 1이 붙은 문제 탭, 2는 this 'for' clause does not guard로 시작하는 줄이다." cap="① 문제 탭 → ② '이 for는 아래 줄을 챙기지 않아요'라는 말이에요." %}

반복이 이상하게 한 번만 되면 `for` 줄 끝을 보세요.

## 제대로 대답할 때까지

5편의 나눠 주기 프로그램은 0명이라고 하면 바로 끝나 버렸어요. 이번에는 0명이나 -3명처럼 말이 안 되는 대답을 하면, 제대로 대답할 때까지 다시 물어볼 거예요. 그런데 몇 번 물어보게 될지는 아무도 몰라요. 한 번일 수도, 열 번일 수도 있어요.

{% include art.html f="c-from-scratch/06-while" cap="0명이라고 하면 처음 질문으로 돌아가요." %}

이럴 때 쓰는 게 `while`이에요. '~하는 동안'이라는 뜻이고, 괄호 안에는 질문 하나만 들어가요. `count.c`를 이걸로 바꾸고, 실행해서 `0`, `-3`, `5`를 차례로 대답해 보세요.

```c
#include <stdio.h>

int main(void) {
    int candy = 12;
    int people = 0;

    while (people <= 0) {
        printf("몇 명이 나눠요? ");
        scanf("%d", &people);
    }

    printf("한 사람에 %d개씩, %d개 남아요\n", candy / people, candy % people);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/06/play/4-1-again.webp" w=778 h=494 alt="0, -3, 5를 차례로 대답한 화면. 빨간 상자 1은 코드의 people <= 0, 2는 마지막 대답 5, 3은 '한 사람에 2개씩, 2개 남아요'다." cap="① 0명이나 그보다 적으면 다시 묻고, ② 5명이라고 하니 ③ 나눠 줬어요." %}

`people`에 처음부터 0을 넣어 둔 까닭이 있어요. `while`은 **들어가기 전에 먼저** 물어보거든요. 처음에 0이 들어 있어야 `people <= 0`이 맞아서 첫 질문을 하러 들어가요.

- 몇 번 할지 알면 `for`
- 언제 끝날지 모르면 `while`

대답은 꼭 숫자로 해 주세요. 글자를 치면 `%d`가 그 글자를 데려가지 못하고 줄에 그대로 남아서, 같은 질문이 끝없이 나와요. 혹시 그렇게 됐다면 바로 아래를 보세요.

## 안 멈춰요! {#안-멈춰요}

마지막으로 무서운 걸 하나 해 볼게요. 사탕을 하나씩 먹는 프로그램이에요. `count.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    int candy = 3;

    while (candy > 0) {
        candy--;
        printf("냠! %d개 남았어요\n", candy);
    }
    printf("다 먹었어요\n");
    return 0;
}
```

```text
냠! 2개 남았어요
냠! 1개 남았어요
냠! 0개 남았어요
다 먹었어요
```

여기서 `candy--;` 줄을 지우면 어떻게 될까요? 먹어도 먹어도 사탕이 안 줄어요. `candy > 0`은 언제까지나 맞고, 프로그램은 끝날 줄을 몰라요. 아래에서 멈추는 법을 먼저 읽고, **지우고 실행해 보세요.**

```text
냠! 3개 남았어요
냠! 3개 남았어요
냠! 3개 남았어요
(끝없이 나와요)
```

이런 걸 **무한 반복**이라고 해요. 컴퓨터가 망가진 건 아니니까 놀라지 말고 이렇게 멈추세요.

1. 터미널 안을 마우스로 한 번 눌러요.
2. <kbd>Ctrl</kbd>을 누른 채로 <kbd>C</kbd>를 눌러요. 복사할 때 쓰는 그 키인데, 여기서는 "그만!"이라는 뜻이에요. 안 멈추면 1번부터 한 번 더 해 보세요. 터미널 글자가 드래그돼 있으면 "그만!" 대신 복사가 되거든요.

{% include shot.html src="/assets/img/c-from-scratch/06/play/5-2-stopped.webp" w=778 h=512 alt="무한 반복을 Ctrl+C로 멈춘 화면. 빨간 상자 1은 되풀이되던 여섯 줄 '냠! 3개 남았어요', 2는 그 아래에 다시 나온 PS C:₩c-lecture>다." cap="① 끝없이 나오던 줄이 멈추고 ② PS로 시작하는 줄이 다시 나오면 끝난 거예요." %}

실행하는 동안 위쪽에 작은 버튼 줄이 생기고, 거기에 빨간 네모가 있어요. 눌러 보고 싶을 텐데, 직접 해 보니 버튼 줄만 사라지고 **프로그램은 계속 돌고 있었어요.** ▷로 실행한 프로그램은 <kbd>Ctrl</kbd>+<kbd>C</kbd>로 멈추는 게 확실해요.

반복문을 쓸 때는 스스로 물어보세요. **"이 반복은 언제 끝나지?"** 끝나게 해 주는 줄이 안에 있어야 해요. 여기서는 `candy--`가 그 줄이었어요.

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 첫날은 사탕 1개, 둘째 날은 2개, 이렇게 열째 날 10개까지 모으면 모두 몇 개일까요? 합을 담을 상자 `sum`을 0으로 만들어 두고, 한 바퀴마다 `i`를 더해 보세요.
2. 구구단 3단을 찍어 보세요. `for`가 아홉 바퀴 돌면 돼요.

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int i;
    int sum = 0;

    for (i = 1; i <= 10; i++) {
        sum = sum + i;
    }
    printf("모두 %d개예요\n", sum);
    return 0;
}
```

```text
모두 55개예요
```

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int i;

    for (i = 1; i <= 9; i++) {
        printf("3 x %d = %d\n", i, 3 * i);
    }
    return 0;
}
```

```text
3 x 1 = 3
3 x 2 = 6
3 x 3 = 9
3 x 4 = 12
3 x 5 = 15
3 x 6 = 18
3 x 7 = 21
3 x 8 = 24
3 x 9 = 27
```

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- `for (출발; 물어보기; 한 바퀴마다)`는 몇 번 할지 알 때 써요. 줄 끝에 `;`를 붙이면 헛돌아요.
- `while (질문)`은 질문이 맞는 동안 계속해요. 언제 끝날지 모를 때 써요.
- `i++`는 상자 `i`를 1 늘리고, `i--`는 1 줄여요.
- 프로그램이 안 멈추면 터미널을 한 번 누르고 <kbd>Ctrl</kbd>+<kbd>C</kbd>를 눌러요.

</div>

이제 묻고, 따져 보고, 될 때까지 되풀이할 수 있어요. 프로그램이 하는 일은 거의 다 이 셋을 엮은 거예요. 다음에는 반복 안에 반복을 넣어서, 사탕을 상자에 줄 맞춰 담아 볼게요.
