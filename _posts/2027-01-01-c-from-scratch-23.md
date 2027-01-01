---
title: "C언어 처음부터 23편 — 디버거: 답이 모자란데 어디가 틀렸는지 모르겠어요"
date: 2027-01-01 22:35:00 +0900
categories: [C언어]
tags: [c, 디버거, 디버깅, 중단점, vscode]
series: c-from-scratch
series_order: 23
scene: "답이 모자란데 어디가 틀렸는지 모르겠어요"
format: story
audience: 2편에서 빨간 점을 찍어 본 사람, 15편의 포인터와 함수까지 읽은 사람. 에러도 없는데 답이 틀리거나, 프로그램이 말없이 꺼져서 찾아온 사람
keywords: [VS Code C언어 디버깅, 중단점, F10 F11 차이, 조사식, 호출 스택, Segmentation fault]
description: 에러도 경고도 없는데 답이 틀려요. 프로그램을 세워 놓고 상자 속을 보면서 범인을 찾고, 말없이 꺼지는 프로그램은 꺼진 줄에서 붙잡아 봐요.
guide: >-
  프로그램을 원하는 줄에서 세우고, 한 줄씩 보내고, 값과 부른 차례를 보는 법을 배워요.
  프로그램이 말없이 꺼져서 왔다면 [여기](#말없이-꺼지는-프로그램)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(사람, 점원, 벌레, 문) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "VS Code: Debug code"
    url: https://code.visualstudio.com/docs/debugtest/debugging
    note: "빨간 점, 단위 실행, 조사식, 호출 스택의 이름과 단축키의 근거"
  - title: "VS Code: Debug C++ in Visual Studio Code"
    url: https://code.visualstudio.com/docs/cpp/cpp-debug
    note: "C/C++ 확장으로 C 프로그램을 세우고 조건을 거는 방법의 근거"
---

이번 주에 사탕을 3개, 5개, 2개, 4개 팔았어요. 더하면 14개죠. 더하는 일을 점원 `total`에게 맡겨 봤어요.

이번에는 파일 하나짜리 연습이라 `c-lecture` 폴더를 써요. 22편의 `c-shop`이 열려 있으면 **파일(File) > 최근 항목 열기(Open Recent)**에서 `c-lecture`를 고르세요. 그리고 `count.c`를 새로 만들어서 실행해 보세요.

{% include pic.html src="/assets/img/c-from-scratch/23/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 count.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 count.c로 치고 Enter." %}

```c
#include <stdio.h>

int total(const int *sold, int n) {
    int sum = 0;

    for (int i = 1; i < n; i++) {
        sum = sum + sold[i];
    }
    return sum;
}

int main(void) {
    int sold[4] = {3, 5, 2, 4};
    int sum = total(sold, 4);

    printf("모두 %d개\n", sum);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/23/play/2-1-count.webp" w=778 h=468 alt="count.c를 실행한 VS Code. 빨간 상자 1은 코드의 total(sold, 4), 2는 터미널의 모두 11개다." cap="① 네 날 판 것을 더해 달라고 했는데 ② 14개가 아니라 11개래요." %}

3개가 모자라요. 그런데 문제 탭은 비어 있어요. 번역가는 **말이 되는지**만 보지, **답이 맞는지**는 모르거든요. 이렇게 답이 틀리게 만드는 잘못을 **버그**(bug, 벌레)라고 하고, 벌레를 잡는 일을 **디버깅**이라고 해요.

눈치 빠른 사람은 벌써 찾았을지도 몰라요. 그래도 모르는 척하고 따라와 보세요. 코드가 백 줄이면 눈으로는 못 찾아요.

## 세워 놓고 보기

프로그램은 너무 빨리 지나가요. 영화를 멈춰 놓고 한 장면씩 넘겨 보듯이, 프로그램도 세워 놓고 한 줄씩 넘겨 볼 수 있어요. 2편에서 잠깐 해 본 그 방법이에요.

1. 7번 줄 `sum = sum + sold[i];`의 줄 번호 왼쪽을 눌러 **빨간 점**을 찍어요. VS Code에서는 **중단점**(breakpoint)이라고 불러요. 답을 쌓는 줄이 제일 의심스러우니까 여기에 찍었어요.
2. <kbd>F5</kbd>를 눌러요. 점을 찍은 줄에서 멈추고, 왼쪽에 상자들이 나와요.

{% include shot.html src="/assets/img/c-from-scratch/23/play/3-1-stop.webp" w=800 h=400 alt="7번 줄에서 멈춘 VS Code. 빨간 상자 1은 7번 줄 왼쪽의 점, 2는 왼쪽 변수 칸의 i = 1, 3은 sum = 0이다." cap="① 점을 찍은 줄에서 멈췄어요. ② i는 1이고 ③ sum은 아직 0이에요." %}

노란 줄은 **이제 할 차례**인 줄이에요. 아직 아무것도 안 더했는데 `i`가 벌써 `1`이에요. 배열의 칸은 0번부터인데요.

정말 그런지, 지금 더하려는 값도 볼까요? 변수 칸의 `sold`에는 배열이 있는 곳(주소)만 나와서, `sold[i]`가 몇인지는 바로 안 보여요. 보고 싶은 것을 직접 적어 두는 칸이 있어요.

왼쪽의 **조사식(Watch)** 칸에 마우스를 올리면 나오는 **+**를 누르고 `sold[i]`라고 적은 다음 <kbd>Enter</kbd>를 눌러요.

{% include shot.html src="/assets/img/c-from-scratch/23/play/3-2-watch.webp" w=800 h=400 alt="조사식 칸에 sold[i]를 적은 화면. 빨간 상자 1은 조사식에 나온 sold[i] = 5다." cap="처음 더하려는 값이 5예요. 첫날 판 3은 벌써 지나갔어요." %}

범인을 찾았어요. 첫날 판 3개를 안 더한 거예요. 3개가 모자랐던 것과 딱 맞죠.

### 한 줄씩 보내기

<kbd>F10</kbd>을 누르면 노란 줄만 하고 다음 차례에서 멈춰요. 한 번 누르면 `sum`이 바뀌고 노란 줄이 6번 줄 `for`로 올라가요. 한 번 더 누르면 `i`가 늘고 7번 줄로 돌아와요. 이렇게 두 번씩 누르면서 `sum`과 `i`를 지켜보세요.

{% include art.html f="c-from-scratch/23-film" cap="한 장면씩 넘겨 보니 ① 5, ② 2, ③ 4만 더하고 끝나요. 3은 나온 적이 없어요." %}

하나 더 있어요. <kbd>F5</kbd>를 누르면 **다음 점까지** 한꺼번에 가요. 점이 반복문 안에 있으니 한 바퀴 돌고 같은 자리에서 또 멈춰요.

다 봤으면 위쪽에 생긴 작은 막대의 빨간 네모(<kbd>Shift</kbd>+<kbd>F5</kbd>)를 눌러 끝내세요. 이제 6번 줄의 `int i = 1`을 `int i = 0`으로 고치고 ▷를 눌러요.

{% include shot.html src="/assets/img/c-from-scratch/23/play/4-1-fixed.webp" w=778 h=468 alt="i를 0부터 시작하게 고치고 실행한 화면. 빨간 상자 1은 코드의 int i = 0, 2는 터미널의 모두 14개다." cap="① 0번부터 세게 고쳤더니 ② 14개가 나왔어요." %}

## 점원이 일하는 곳으로 들어가기

이번에는 `main`에 점을 찍어 봐요. 7번 줄의 점을 눌러 지우고, 14번 줄 `int sum = total(sold, 4);`에 찍은 다음 <kbd>F5</kbd>를 눌러요.

이때 조사식의 `sold[i]`에는 `-var-create: unable to…`라는 영어가 떠요. `main`에는 `i`가 없어서 **지금은 볼 수 없다**는 말이에요. 고장이 아니니 그냥 둬도 되고, 그 줄에 마우스를 올려 **X**를 누르면 지워져요.

여기서 <kbd>F10</kbd>을 누르면 점원이 일을 다 마치고 온 다음 줄로 가요. <kbd>F11</kbd>을 누르면 **점원이 일하는 곳으로 따라 들어가요.** `total` 안의 첫 줄에서 멈춰요. 다 봤으면 <kbd>Shift</kbd>+<kbd>F11</kbd>로 한 번에 나와요.

{% include art.html f="c-from-scratch/23-door" cap="① F10은 답만 받아 오고, ② F11은 따라 들어가고, ③ Shift+F11은 다시 나와요." %}

| 누르는 키 | 하는 일 |
|---|---|
| <kbd>F5</kbd> | 시작하기, 다음 점까지 가기 |
| <kbd>F10</kbd> | 한 줄 하기. 함수는 통째로 |
| <kbd>F11</kbd> | 함수 안으로 들어가기 |
| <kbd>Shift</kbd>+<kbd>F11</kbd> | 함수를 끝내고 부른 곳으로 나오기 |
| <kbd>Shift</kbd>+<kbd>F5</kbd> | 그만 보기 |

`printf` 줄에서는 <kbd>F10</kbd>을 쓰세요. <kbd>F11</kbd>로 들어가 봐야 남이 만든 조각이라 볼 코드가 없어요.

다 해 봤으면 <kbd>Shift</kbd>+<kbd>F5</kbd>로 끝내고 점도 지우세요.

## 말없이 꺼지는 프로그램

틀린 답보다 더 답답한 건 **아무 말 없이 꺼지는** 프로그램이에요. 이번 점원 `add`는 15편에서처럼 상자가 있는 곳을 건네받아 그 상자에 1을 더해 줘요. `count.c`를 이걸로 바꾸고 ▷로 실행해 보세요.

```c
#include <stdio.h>

void add(int *count) {
    *count = *count + 1;
}

int main(void) {
    int count = 2;
    int *pin = NULL;

    add(&count);
    printf("%d개\n", count);
    add(pin);
    printf("%d개\n", count);
    return 0;
}
```

`3개`만 찍히고 끝나요. 두 번째 `printf`는 어디 갔을까요? 이번에는 점을 찍지 말고 <kbd>F5</kbd>로 실행해 보세요.

{% include shot.html src="/assets/img/c-from-scratch/23/play/5-1-crash.webp" w=800 h=620 alt="F5로 실행했더니 4번 줄에서 멈춘 화면. 빨간 상자 1은 예외가 발생했다는 상자, 2는 호출 스택의 add, 3은 그 아래 main이다." cap="① 꺼지는 줄에서 멈추고 까닭을 알려 줘요. ② 여기는 add이고 ③ add를 부른 곳은 main이에요." %}

점을 안 찍었는데도 **꺼지는 바로 그 줄**에서 멈췄어요. `Segmentation fault`는 '들어가면 안 되는 자리를 건드렸다'는 말이에요. 왼쪽 변수 칸을 보면 `add`가 건네받은 `count`가 `0x0`, 그러니까 `NULL`이에요. 아무 데도 안 가리키는 핀을 들고 찾아간 거예요.

그런데 `add`는 두 번 불렀어요. 둘 중 누가 이상한 핀을 건넸을까요? 왼쪽 아래 **호출 스택(Call Stack)**이 알려 줘요. 맨 위가 지금 있는 곳, 그 아래가 **부른 곳**이에요. (`[1]`만 보이고 아래가 접혀 있으면 앞의 `>`를 눌러 펼쳐요.) 아래의 `main`을 누르면 부른 줄로 데려다줘요.

{% include shot.html src="/assets/img/c-from-scratch/23/play/5-2-caller.webp" w=800 h=620 alt="호출 스택에서 main을 누른 화면. 빨간 상자 1은 호출 스택의 main, 2는 초록 띠가 생긴 13번 줄 add(pin);이다." cap="① main을 눌렀더니 ② 13번 줄에서 불렀대요. 범인은 add가 아니라 pin이에요." %}

꺼진 곳은 4번 줄이지만 고칠 곳은 13번 줄이에요. 앞으로 프로그램이 말없이 꺼지면 ▷ 말고 <kbd>F5</kbd>로 한 번 더 실행해 보세요.

<details markdown="1">
<summary>더 알아보기: 백 바퀴 도는데 마지막 바퀴만 보고 싶어요</summary>

빨간 점에 **조건**을 달 수 있어요. 점을 마우스 오른쪽 버튼으로 누르고 **중단점 편집(Edit Breakpoint)...** 을 고른 다음, `i == 99`처럼 적고 <kbd>Enter</kbd>를 눌러요. 그러면 `i`가 99일 때만 멈춰요. 0부터 세니까 99가 백 번째 바퀴예요.

</details>

<details markdown="1">
<summary>더 알아보기: printf로 찍어 보면 안 되나요?</summary>

좋은 방법이에요. 의심스러운 줄 앞에 `printf("i=%d sum=%d\n", i, sum);`을 적어 두면 지나간 값을 한눈에 볼 수 있어요. 다만 보고 싶은 것이 바뀔 때마다 고쳐서 다시 실행해야 하고, 다 찾은 다음에는 지워야 해요. 값이 어떻게 변해 왔는지 볼 때는 `printf`, 한곳에서 여러 상자를 들여다볼 때는 세워 놓고 보기가 편해요.

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

벌레가 한 마리씩 숨어 있어요. 눈으로 찾지 말고, 점을 찍고 세워서 찾아보세요. 하나를 시작할 때마다 <kbd>Shift</kbd>+<kbd>F5</kbd>로 앞의 것을 끝내고, 점을 지우고, `count.c`를 문제의 코드로 바꿔요.

1. 하루에 평균 몇 개 팔았는지 구해요. 14 나누기 4니까 `3.5개`여야 하는데 `3.0개`가 나와요. `double average` 줄에 점을 찍고, 조사식에 `sum / 4`를 적어 보세요.

   ```c
   #include <stdio.h>

   int main(void) {
       int sold[4] = {3, 5, 2, 4};
       int sum = 0;

       for (int i = 0; i < 4; i++) {
           sum = sum + sold[i];
       }
       double average = sum / 4;
       printf("하루에 %.1f개\n", average);
       return 0;
   }
   ```

2. 가장 많이 판 날에 몇 개를 팔았는지 찾아요. `5개`여야 하는데 `3개`가 나와요. `best = i;` 줄에 점을 찍고, <kbd>F5</kbd>를 누를 때마다 `best`가 어떻게 변하는지 보세요.

   ```c
   #include <stdio.h>

   int main(void) {
       int sold[4] = {3, 5, 2, 4};
       int best = 0;

       for (int i = 0; i < 4; i++) {
           if (sold[i] > best) {
               best = i;
           }
       }
       printf("가장 많이 판 날은 %d개\n", best);
       return 0;
   }
   ```

<details markdown="1">
<summary>1번 답 보기</summary>

조사식에 `sum / 4`가 `3`이라고 나와요. 2편에서 본 것처럼 통째로 된 수끼리 나누면 나머지를 버려요. `double` 상자에 담기 전에 벌써 3이 된 거예요. 한쪽을 `4.0`으로 바꾸면 돼요.

```c
    double average = sum / 4.0;
```

```text
하루에 3.5개
```

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

멈출 때마다 `best`가 0, 0, 1, 2예요. 둘째 날에 5개를 판 걸 봤는데도 1이 들어갔어요. 판 개수가 아니라 **칸 번호**를 넣고 있는 거예요. 개수를 넣어야죠.

```c
            best = sold[i];
```

```text
가장 많이 판 날은 5개
```

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 답이 틀리면 의심스러운 줄에 **빨간 점**을 찍고 <kbd>F5</kbd>. 왼쪽 칸에서 상자 속을 봐요.
- 보고 싶은 것은 **조사식**에 적어요. `sold[i]`처럼 배열의 한 칸도, `sum / 4`처럼 계산한 값도 볼 수 있어요.
- <kbd>F10</kbd>은 한 줄, <kbd>F11</kbd>은 함수 안으로 들어가요.
- 말없이 꺼지면 점 없이 <kbd>F5</kbd>. 꺼진 줄에서 멈춰요. **호출 스택**에서 누가 불렀는지 봐요.

</div>

이제 필요한 도구가 다 모였어요. 도시락, 장부, 파일 나누기, 그리고 벌레 잡기까지. 다음 글에서는 정말로 **사탕 가게를 열어요.**
