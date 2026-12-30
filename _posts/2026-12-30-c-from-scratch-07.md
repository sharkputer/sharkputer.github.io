---
title: "C언어 처음부터 7편 — 중첩 반복문: 사탕을 줄 맞춰 담기"
date: 2026-12-30 13:00:00 +0900
categories: [C언어]
tags: [c, for, 중첩 반복문, 별 찍기, 구구단]
series: c-from-scratch
series_order: 7
scene: "사탕이 한 줄로만 나와요"
format: story
audience: 6편에서 for로 사탕을 세어 본 사람. 별 찍기나 구구단에서 for 안의 for가 헷갈려서 찾아온 사람
keywords: [C언어 이중 for문, 중첩 반복문, for문 안에 for문, 별 찍기, 구구단]
description: 사탕 12개를 세 줄, 네 칸 상자에 맞춰 담아요. 두 for가 상자 하나를 같이 쓰면 어떻게 되는지도 봐요.
guide: >-
  반복 안에 반복을 넣어서 줄과 칸을 맞추는 법을 배워요.
  줄이 모자라거나 안 멈춰서 왔다면 [여기](#두-줄이-사라졌어요)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(사람, 시계, 상자, 사탕) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "for loop"
    url: https://en.cppreference.com/w/c/language/for
    note: "안쪽 for가 다 끝나야 바깥 for의 i++로 넘어간다는 근거"
---

친구에게 줄 사탕 12개를 선물 상자에 담을 거예요. 상자는 세 줄이고, 한 줄에 네 칸이에요. 화면에는 사탕 하나를 `*` 하나로 찍어 볼게요. 6편에서 배운 `for`를 열두 바퀴 돌리면 될 것 같죠? `box.c`를 새로 만들어서 실행해 보세요.

{% include pic.html src="/assets/img/c-from-scratch/07/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 box.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 box.c로 치고 Enter." %}

```c
#include <stdio.h>

int main(void) {
    int i;

    for (i = 1; i <= 12; i++) {
        printf("* ");
    }
    printf("\n");
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/07/play/2-1-row.webp" w=778 h=410 alt="box.c를 실행한 VS Code. 빨간 상자 1은 실행 버튼, 2는 터미널에 한 줄로 나온 별 열두 개다." cap="① 버튼을 눌렀더니 ② 열두 개가 한 줄로 늘어섰어요." %}

개수는 맞아요. 그런데 이래서는 상자에 못 담아요.

{% include art.html f="c-from-scratch/07-row" cap="사탕은 열두 개가 맞는데, 상자는 텅 비었어요." %}

`printf`는 `\n`을 만나야 줄을 바꿔요. 그러니까 **네 개 찍고 줄 바꾸기**를 세 번 해야 해요.

## 줄 담기를 세 번

한 줄만 떼어 놓고 보면 6편에서 이미 한 일이에요. 네 바퀴 돌면서 하나씩 찍고, 다 돌면 줄을 바꿔요. 이걸 세 번 되풀이하면 되는데, 되풀이는 `for`가 잘하죠. 그래서 **`for`를 통째로 다른 `for` 안에 넣어요.** `box.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    int row;
    int col;

    for (row = 1; row <= 3; row++) {
        for (col = 1; col <= 4; col++) {
            printf("* ");
        }
        printf("\n");
    }
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/07/play/3-1-box.webp" w=778 h=506 alt="for 안에 for를 넣고 실행한 화면. 빨간 상자 1은 바깥 for의 괄호 안, 2는 안쪽 for의 괄호 안, 3은 터미널에 나온 첫 줄 별 네 개다." cap="① 바깥 for는 줄을 세고 ② 안쪽 for는 칸을 세요. ③ 첫 줄에 네 개, 이런 줄이 세 줄 나왔어요." %}

`row`는 줄, `col`은 칸을 세는 상자예요. 표의 줄과 칸을 영어로 row, column이라고 해서 이런 이름을 많이 써요.

{% include art.html f="c-from-scratch/07-box" cap="① 첫 줄을 다 채우고 ② 줄을 바꾸고 ③ 둘째 줄을 채워요. ④ 또 줄을 바꾸고 ⑤ 셋째 줄까지 채우면 끝이에요." %}

### 정말 그 차례로 돌까요?

궁금하면 찍어 보면 돼요. `printf("* ");` 줄을 이렇게 바꾸고 실행해 보세요. 앞의 `%d`에는 `row`가, 뒤의 `%d`에는 `col`이 차례로 들어가서 지금이 몇째 줄 몇째 칸인지 보여 줘요.

```c
            printf("%d-%d ", row, col);
```

{% include shot.html src="/assets/img/c-from-scratch/07/play/3-2-where.webp" w=778 h=506 alt="줄 번호와 칸 번호를 찍은 화면. 빨간 상자 1은 첫 줄 1-1 1-2 1-3 1-4, 2는 둘째 줄 2-1 2-2 2-3 2-4다." cap="① 첫 줄 네 칸을 다 돌고 나서야 ② 둘째 줄로 가요." %}

앞의 숫자가 줄, 뒤의 숫자가 칸이에요. 첫 줄에 머무는 동안 칸이 1, 2, 3, 4로 끝까지 가죠. 시곗바늘과 똑같아요.

{% include art.html f="c-from-scratch/07-clock" cap="① 긴바늘이 한 바퀴를 다 돌아야 ② 짧은바늘이 한 칸 가요." %}

줄을 바꾸는 `printf("\n");`의 자리도 중요해요. 안쪽 `for`의 `}` **바로 뒤, 바깥 `for` 안**에 있어야 한 줄을 다 채우고 줄을 바꿔요. 안쪽 중괄호 안으로 들어가면 한 칸을 찍을 때마다 줄을 바꿔서, 열두 줄이 돼요.

## 두 줄이 사라졌어요 {#두-줄이-사라졌어요}

세는 상자를 하나 아껴 볼까요? 줄도 `row`로 세고, 칸도 `row`로 세는 거예요. 번호를 찍던 줄을 `printf("* ");`로 돌려놓고, `int col;` 줄을 지우고, 안쪽 `for`의 `col`을 모두 `row`로 바꿔요.

```c
    for (row = 1; row <= 3; row++) {
        for (row = 1; row <= 4; row++) {
            printf("* ");
        }
        printf("\n");
    }
```

몇 줄이 나올까요? 맞혀 보고 실행하세요.

{% include shot.html src="/assets/img/c-from-scratch/07/play/4-1-same.webp" w=778 h=450 alt="안쪽 for도 row로 세게 고치고 실행한 화면. 빨간 상자 1은 안쪽 for의 row = 1; row <= 4; row++, 2는 터미널에 한 줄만 나온 별 네 개다." cap="① 안쪽도 row로 셌더니 ② 한 줄만 나오고 끝나 버렸어요." %}

세 줄이어야 하는데 한 줄이에요. 문제 탭에도 아무 쪽지가 없어요. 틀린 문장은 하나도 없거든요. 무슨 일이 있었는지 번호 차례대로 상자를 들여다볼게요.

{% include art.html f="c-from-scratch/07-same" cap="상자 하나를 둘이 같이 쓰니, 바깥 for가 엉뚱한 숫자를 봐요." %}

1. 바깥 `for`가 `row`에 1을 넣고 첫 줄을 시작해요.
2. 이제 안쪽 `for` 차례예요.
   - **2-1.** 안쪽도 같은 `row`에 1을 넣고 처음부터 다시 세요.
   - **2-2.** 네 칸을 찍고 1을 더하면 5예요. `5 <= 4`가 틀리니까 안쪽은 멈추고, `row`에는 5가 남아요.
3. 다시 바깥 `for` 차례예요.
   - **3-1.** 남아 있던 5에 1을 더해서 6이 돼요.
   - **3-2.** `6 <= 3`은 틀리니까 거기서 끝나요. 그래서 한 줄뿐이에요.

더 무서운 건, 숫자가 조금만 달라져도 **안 멈춘다**는 거예요. 다섯 줄에 세 칸짜리 상자라면 안쪽이 끝날 때마다 `row`가 4가 되고, 바깥이 1을 더해서 5가 돼요. `5 <= 5`는 맞으니까 또 안으로 들어가고, 안쪽 `for`가 `row`를 다시 1로 돌려놓아요. 그래서 끝없이 돌아요. 그럴 땐 6편에서처럼 터미널을 한 번 누르고 <kbd>Ctrl</kbd>+<kbd>C</kbd>를 누르세요.

`for` 안에 `for`를 넣을 때는 **세는 상자도 따로 하나씩** 만들어요.

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 사탕을 세모 모양으로 쌓아 보세요. 첫 줄은 한 개, 둘째 줄은 두 개, 다섯째 줄은 다섯 개예요. 안쪽 `for`에서 몇 칸까지 갈지 정하는 숫자 `4` 자리에, 숫자 대신 넣을 수 있는 상자가 있어요.
2. 구구단 2단부터 9단까지, 곱한 답만 표로 찍어 보세요. 한 줄이 한 단이라 첫 줄은 2, 4, 6, … 18이에요. `"%d "`로 찍으면 한 자리와 두 자리가 섞여 줄이 삐뚤빼뚤할 거예요. 그럴 땐 `"%3d"`로 바꿔 보세요. 세 칸을 잡아 놓고 오른쪽에 맞춰 찍어 줘요.

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int row;
    int col;

    for (row = 1; row <= 5; row++) {
        for (col = 1; col <= row; col++) {
            printf("* ");
        }
        printf("\n");
    }
    return 0;
}
```

```text
*
* *
* * *
* * * *
* * * * *
```

첫 줄에서는 `row`가 1이라 한 칸, 다섯째 줄에서는 5라서 다섯 칸을 찍어요.

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int dan;
    int i;

    for (dan = 2; dan <= 9; dan++) {
        for (i = 1; i <= 9; i++) {
            printf("%3d", dan * i);
        }
        printf("\n");
    }
    return 0;
}
```

```text
  2  4  6  8 10 12 14 16 18
  3  6  9 12 15 18 21 24 27
  4  8 12 16 20 24 28 32 36
  5 10 15 20 25 30 35 40 45
  6 12 18 24 30 36 42 48 54
  7 14 21 28 35 42 49 56 63
  8 16 24 32 40 48 56 64 72
  9 18 27 36 45 54 63 72 81
```

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- `for` 안에 `for`를 넣으면, 안쪽이 끝까지 다 돌 때마다 바깥이 한 번 나아가요.
- 줄을 바꾸는 `\n`은 안쪽 `for`가 끝난 뒤, 바깥 `for` 안에 넣어요.
- 안쪽과 바깥쪽은 서로 다른 상자로 세요. 같은 상자를 쓰면 일찍 끝나거나 안 멈춰요.

</div>

코드가 슬슬 길어지고 있죠? 다음에는 자주 하는 일에 이름을 붙여서 점원에게 맡겨 볼게요. 그런데 이 점원, 사탕을 바꿔 줬다는데 사탕이 그대로예요.
