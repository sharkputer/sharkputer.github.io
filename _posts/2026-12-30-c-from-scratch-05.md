---
title: "C언어 처음부터 5편 — if와 switch: 싫다는데 사탕을 줘요"
date: 2026-12-30 12:45:00 +0900
categories: [C언어]
tags: [c, if, else, switch, break]
series: c-from-scratch
series_order: 5
scene: "싫다고 했는데 사탕을 줘요"
format: story
audience: 4편에서 비교하면 1 아니면 0이 나오는 걸 본 사람. if가 늘 참이거나 switch가 줄줄이 실행돼서 찾아온 사람
keywords: [C언어 if문, else if, "= 와 == 차이", switch문, switch break]
description: 분명히 n이라고 했는데 사탕이 하나 늘었어요. 갈림길을 만드는 if와 switch를 배우면서 범인을 찾아요.
guide: >-
  대답에 따라 다르게 움직이는 프로그램을 만들고, 말을 안 듣는 까닭 두 가지를 찾아요.
  복습하러 왔다면 맨 끝의 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(사람, 컴퓨터, 상자, 사탕) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "if statement"
    url: https://en.cppreference.com/w/c/language/if
    note: "괄호 안이 0이 아니면 맞는 것으로 본다는 근거"
  - title: "switch statement"
    url: https://en.cppreference.com/w/c/language/switch
    note: "break가 없으면 다음 case로 이어서 실행된다는 근거"
---

"사탕 하나 더 줄까요?" 하고 묻는 프로그램이 있어요. 나는 배가 불러서 `n`, 아니라고 대답했어요. 그런데 사탕이 하나 늘었어요.

{% include art.html f="c-from-scratch/05-no" cap="분명히 됐다고 했는데 왜 줄까요?" %}

대답을 못 들은 걸까요, 듣고도 모른 척한 걸까요? 오늘은 이 프로그램을 직접 만들면서 범인을 찾아볼게요.

## 갈림길 만들기

지금까지 만든 프로그램은 위에서 아래로 한 길로만 갔어요. 대답에 따라 다르게 움직이려면 **갈림길**이 있어야 해요.

{% include art.html f="c-from-scratch/05-fork" cap="푯말에 적힌 질문이 맞으면 위로, 아니면 아래로 가요." %}

이 갈림길이 `if`예요. '만약에'라는 뜻이죠. `give.c`를 새로 만들고 아래 코드를 넣어 보세요.

{% include pic.html src="/assets/img/c-from-scratch/05/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 give.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 give.c로 치고 Enter." %}

```c
#include <stdio.h>

int main(void) {
    int candy = 12;
    char answer;

    printf("하나 더 줄까요? (y/n) ");
    scanf(" %c", &answer);

    if (answer == 'y') {
        candy = candy + 1;
    }

    printf("사탕은 %d개예요\n", candy);
    return 0;
}
```

- `if` 뒤의 괄호에는 **질문**을 적어요. `==`는 4편에서 본 '같아요?'예요.
- 영어 글자 하나는 `'y'`처럼 **작은따옴표**로 감싸요.
- 질문이 맞으면 중괄호 `{ }` 안의 일을 해요. 틀리면 건너뛰어요.
- `candy = candy + 1`은 상자에 든 것에 1을 더해서 다시 넣으라는 말이에요.

두 번 실행하면서 `y`와 `n`을 한 번씩 대답해 보세요.

```text
하나 더 줄까요? (y/n) y
사탕은 13개예요
```

{% include shot.html src="/assets/img/c-from-scratch/05/play/2-1-no.webp" w=778 h=428 alt="give.c를 실행하고 n이라고 대답한 화면. 빨간 상자 1은 실행 버튼, 2는 대답 n, 3은 '사탕은 12개예요'다." cap="① 다시 실행해서 ② 아니라고 했더니 ③ 12개 그대로예요. 말을 잘 들어요." %}

## 등호 하나를 빼먹으면

그럼 처음에 본 프로그램은 왜 그랬을까요? `==`에서 등호를 **하나만** 지우고 다시 실행해 보세요. 대답은 이번에도 `n`이에요.

```c
    if (answer = 'y') {
```

{% include shot.html src="/assets/img/c-from-scratch/05/play/3-1-assign.webp" w=778 h=428 alt="등호 하나로 바꾸고 실행한 화면. 빨간 상자 1은 코드의 answer = 'y', 2는 대답 n, 3은 '사탕은 13개예요'다." cap="① 등호가 하나일 뿐인데 ② 싫다고 해도 ③ 사탕을 줘요." %}

찾았어요. `=`는 묻는 기호가 아니라 **넣는** 기호였죠.

{% include art.html f="c-from-scratch/05-assign" cap="왼쪽은 물어보고, 오른쪽은 내 대답을 바꿔치기해요." %}

내가 `n`이라고 대답해도 `if`에 오는 순간 상자에는 `y`가 들어가고, 괄호 안에는 방금 넣은 `y`가 남아요. 4편에서 맞으면 1, 틀리면 0이라고 했죠? `if`는 괄호 안이 **0만 아니면 맞는 것으로** 봐요. `y`는 0이 아니니까 늘 "맞아요" 길로 가요.

번역가 gcc는 이것도 수상하게 봤어요. **문제(Problems)** 탭에 쪽지가 있어요.

{% include pic.html src="/assets/img/c-from-scratch/05/play/3-2-warning.webp" w=778 h=392 t="쪽지가 있는 곳" alt="문제 탭을 연 VS Code. 빨간 상자 1은 숫자 1이 붙은 문제 탭, 2는 suggest parentheses around assignment used as truth value라는 줄이다." cap="① 문제 탭 → ② '맞는지 묻는 자리에 넣기(=)를 썼네요. 진짜 그러려던 거예요?'라는 말이에요." %}

오래 일한 프로그래머도 하는 실수예요. `if`가 이상하게 움직이면 등호부터 세어 보세요. `==`로 돌려놓고 `n`이라고 대답해서, 다시 12개가 나오는지 확인해 두세요.

## 아니면, 그것도 아니면

3편에서 만든 나눠 주기 프로그램을 기억하나요? 0명이라고 대답하면 꺼져 버렸어요. 이제 미리 막을 수 있어요. `give.c`를 이걸로 바꿔 보세요.

```c
#include <stdio.h>

int main(void) {
    int candy = 12;
    int people;

    printf("몇 명이 나눠요? ");
    scanf("%d", &people);

    if (people == 0) {
        printf("나눠 줄 사람이 없어요\n");
    } else if (people > candy) {
        printf("사탕이 모자라요\n");
    } else {
        printf("한 사람에 %d개씩, %d개 남아요\n", candy / people, candy % people);
    }
    return 0;
}
```

- `else if`는 "그게 아니라면, 혹시 이거예요?"
- `else`는 "다 아니면 이리로 와요."

위에서부터 하나씩 물어보다가 **처음으로 맞는 길 하나만** 가요.

{% include shot.html src="/assets/img/c-from-scratch/05/play/4-1-zero.webp" w=778 h=508 alt="0명이라고 대답한 화면. 빨간 상자 1은 대답 0, 2는 '나눠 줄 사람이 없어요'다." cap="① 0명이라고 해도 꺼지지 않고 ② 말로 알려 줘요." %}

다시 실행해서 `5`와 `20`도 하나씩 넣어 보세요.

```text
몇 명이 나눠요? 5
한 사람에 2개씩, 2개 남아요
```

```text
몇 명이 나눠요? 20
사탕이 모자라요
```

## 버튼이 여러 개인 자판기

이번에는 과자 자판기예요. 1번은 사탕, 2번은 초콜릿, 3번은 젤리. `else if`를 줄줄이 써도 되지만, 번호로 고를 때는 `switch`가 더 어울려요. `give.c`를 이걸로 바꿔 보세요.

```c
#include <stdio.h>

int main(void) {
    int button;

    printf("1 사탕, 2 초콜릿, 3 젤리: ");
    scanf("%d", &button);

    switch (button) {
        case 1:
            printf("사탕이 나왔어요\n");
        case 2:
            printf("초콜릿이 나왔어요\n");
        case 3:
            printf("젤리가 나왔어요\n");
        default:
            printf("없는 번호예요\n");
    }
    return 0;
}
```

`case 1:`은 '1번 버튼이면 여기로'라는 표시예요. `default:`는 맞는 번호가 없을 때 가는 곳이고요. 이 줄들의 끝은 세미콜론이 아니라 **콜론(`:`)**이에요.

실행해서 `1`이라고 대답해 볼까요?

{% include shot.html src="/assets/img/c-from-scratch/05/play/5-1-fall.webp" w=778 h=602 alt="1번을 고른 화면. 빨간 상자 1은 대답 1, 2는 '사탕이 나왔어요', 3은 마지막 줄 '없는 번호예요'다. 그 사이에 초콜릿과 젤리도 나왔다." cap="① 1번만 눌렀는데 ② 사탕부터 ③ '없는 번호예요'까지 다 나왔어요." %}

과자가 우르르 쏟아졌어요. 공짜라면 좋겠지만, 이건 고장이에요.

{% include art.html f="c-from-scratch/05-slide" cap="case는 들어가는 문이에요. 나가는 문은 따로 만들어야 해요." %}

`case`는 **어디로 들어갈지**만 정해 줘요. 어디서 나갈지는 안 정해 줘서, 한번 들어가면 바닥까지 미끄러져요. 나가는 문이 `break`예요. `case`마다 일이 끝나는 자리에 넣어 줘요. `switch` 부분만 이렇게 고치고, `1`과 `7`을 한 번씩 넣어 보세요.

```c
    switch (button) {
        case 1:
            printf("사탕이 나왔어요\n");
            break;
        case 2:
            printf("초콜릿이 나왔어요\n");
            break;
        case 3:
            printf("젤리가 나왔어요\n");
            break;
        default:
            printf("없는 번호예요\n");
    }
```

```text
1 사탕, 2 초콜릿, 3 젤리: 1
사탕이 나왔어요
```

```text
1 사탕, 2 초콜릿, 3 젤리: 7
없는 번호예요
```

맨 아래 `default`는 어차피 바닥이라 `break`가 없어도 돼요.

<details markdown="1">
<summary>if와 switch, 언제 어느 쪽을 쓸까요?</summary>

- **`switch`:** 번호나 글자 하나처럼 딱 떨어지는 값으로 고를 때. 메뉴 고르기가 딱이에요.
- **`if`:** "5개보다 많으면", "6살 이하이면"처럼 크기를 따지거나, 질문 두 개를 `&&`나 `||`로 이을 때.

`switch`로 되는 일은 `if`로도 다 돼요. 헷갈리면 `if`를 쓰세요.

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 4편의 할인 문제를 다시 풀어요. 나이를 묻고 6살 이하이거나 65살 이상이면 "1000원이에요", 아니면 "3000원이에요"가 나오게 해 보세요.
2. 자판기의 `default:` 바로 위에 4번 버튼을 달아 보세요. 뭐가 나올지는 마음대로요. `break`를 잊지 말고요.

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int age;

    printf("몇 살이에요? ");
    scanf("%d", &age);

    if (age <= 6 || age >= 65) {
        printf("1000원이에요\n");
    } else {
        printf("3000원이에요\n");
    }
    return 0;
}
```

```text
몇 살이에요? 5
1000원이에요
```

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- `if (질문) { }`은 질문이 맞을 때만 중괄호 안의 일을 해요. `else if`와 `else`로 길을 더 만들 수 있어요.
- `==`는 묻기, `=`는 넣기예요. `if` 안에 `=`를 쓰면 대답이 바꿔치기돼요.
- `switch`는 번호로 고를 때 써요. `case`마다 `break`로 나가는 문을 만들어요.

</div>

0명이라고 하면 이제 "나눠 줄 사람이 없어요" 하고 끝나요. 그런데 한 번 잘못 말했다고 끝내 버리는 건 좀 야박하죠. 제대로 대답할 때까지 다시 물어봐 주면 어떨까요?
