---
title: "C언어 처음부터 21편 — 컴파일과 링크: hello.exe는 누가 만들었을까"
date: 2027-01-01 21:50:00 +0900
categories: [C언어]
tags: [c, gcc, 컴파일, 링크]
series: c-from-scratch
series_order: 21
scene: "만든 적 없는 파일이 생겼어요"
format: story
audience: 8편의 함수까지 읽은 사람. undefined reference나 implicit declaration 같은 에러 문구 때문에 찾아온 사람
keywords: [C언어 컴파일 과정, include 뜻, 링크 오류, undefined reference, implicit declaration]
description: ▷를 눌렀더니 만든 적 없는 파일이 하나 생겼어요. 번역가 gcc가 버튼 뒤에서 무슨 일을 하는지 따라가 봐요.
guide: >-
  1편에서 만든 `hello.c`를 다시 써요. 두 번 일부러 틀려 보면서 버튼 뒤에서 일어나는 일을 찾아가요.
  에러 문구 때문에 왔거나 복습하러 왔다면 맨 끝의 [오늘 배운 것](#오늘-배운-것)만 보세요.
history:
  - version: "1"
    date: 2027-01-01
    note: 처음 공개
    env: Windows 11 · VS Code 1.151.0 · C/C++ 확장 1.35.6 · MSYS2 gcc 16.2.0(Rev7)
made:
  tool: Claude Code 2.1.354(VS Code 확장)·2.1.358(Hide), Antigravity 1.6.4·1.6.5(검토, 그림)
  ai:
    - model: opus-5.6-xhigh
      did: 글 쓰기, 비유 그림 구성하기(종이, 말풍선, 화살표, 번호, 배치), VS Code에서 버튼으로 실행해 화면 찍기
    - model: opus-5.5-xhigh
      did: 처음 초안 쓰기
    - model: gemini-image
      did: 비유 그림에 나오는 캐릭터와 물건(번역가 gcc, 사람, 컴퓨터, 상자, 사탕 등) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 버튼으로 실행하기, 원리를 그림으로 보여 주기, 처음 배우는 사람이 흥미를 잃지 않게 쓰기라는 방향을 정하고, 번역가 캐릭터와 그림체를 골랐어요. 올리기 전에 글을 검수했어요.
sources:
  - title: "GCC: Options Controlling the Kind of Output"
    url: https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html
    note: "gcc가 설명서 붙이기(전처리), 번역, 조각 맞추기(링크)를 차례로 한다는 근거"
  - title: "Phases of translation"
    url: https://en.cppreference.com/w/c/language/translation_phases
    note: "#include를 먼저 처리하고, 마지막에 라이브러리 조각을 이어 붙인다는 근거"
  - title: "Main function"
    url: https://en.cppreference.com/w/c/language/main_function
    note: "C 프로그램이 main에서 시작한다는 근거"
---

왼쪽 파일 목록에는 만든 적 없는 파일이 있어요. 20편의 `sell.exe`, 19편의 `guest.exe`처럼 `.exe`로 끝나는 것들이요. 1편에서 만든 `hello.c`를 오랜만에 열어서 ▷를 눌러 보세요. 그 바로 아래에도 `hello.exe`가 있어요.

{% include pic.html src="/assets/img/c-from-scratch/21/play/1-1-hello-exe.webp" w=420 h=180 t="hello.exe가 있는 곳" alt="VS Code 왼쪽 탐색기. c-lecture 폴더의 hello.c 아래에 있는 hello.exe가 빨간 상자로 표시돼 있다." cap="왼쪽 목록이에요. 내 화면에는 다른 파일이 더 있을 수 있어요." %}

누가 만들었을까요? 범인은 번역가 gcc예요.

{% include art.html f="c-from-scratch/21-who" cap="① 내가 쓴 hello.c를 ② 번역가가 옮기면 ③ 컴퓨터가 읽는 hello.exe가 돼요." %}

컴퓨터는 번역본만 읽어요. 그래서 `hello.c`를 고쳐도 ▷를 다시 누르기 전까지 `hello.exe`는 옛날 그대로예요.

그런데 gcc가 번역만 한 건 아니에요. 우리가 쓴 코드에는 이상한 점이 하나 있거든요.

## 나는 printf를 만든 적이 없는데

```c
#include <stdio.h>

int main(void) {
    printf("안녕!\n");
    return 0;
}
```

`printf`도 함수예요. 화면에 글자를 써 주는 점원이죠. 8편에서는 점원에게 시킬 일을 우리가 직접 적었어요. 그런데 `printf`가 글자를 **어떻게** 쓰는지는 이 코드 어디에도 없어요. 우리는 이름만 불렀어요.

번역가는 이 이름을 어떻게 알아들었을까요? 화면에 글자를 쓰는 일은 정말로 누가 했을까요? 비밀은 두 개예요.

## 첫 번째 비밀: 설명서

맨 윗줄을 보세요. `#include <stdio.h>`는 "번역하기 전에 **stdio.h**라는 설명서를 여기 붙여 줘"라는 말이에요. 그 안에 printf를 어떻게 부르는지가 적혀 있어요. 16편의 `string.h`는 `strcmp`, 18편의 `stdlib.h`는 `malloc`을 부르는 법이 적힌 설명서예요.

{% include art.html f="c-from-scratch/21-include" cap="① 설명서를 맨 위에 붙여 두면 ② 번역가가 printf를 알아들어요." %}

정말 그런지 확인해 볼까요? `hello.c`의 맨 윗줄을 지우고 ▷를 눌러 보세요. 인사 대신 아래쪽에 문제 탭이 열려요.

{% include shot.html src="/assets/img/c-from-scratch/21/play/2-1-noinclude.webp" w=778 h=414 alt="#include 줄을 지우고 실행한 VS Code. 빨간 상자 1은 빨간 물결이 생긴 printf, 2는 문제 목록의 implicit declaration of function 'printf' 줄이다." cap="① 코드의 printf에 빨간 물결이 생기고 ② 문제 탭에 빨간 에러가 나와요. 그 아래 노란 줄도 설명서가 없어서 같이 나온 경고예요." %}

`implicit declaration of function 'printf'`. 8편에서 점원을 `main` 아래에 적었을 때 본 말이에요. **"printf라는 이름은 들은 적이 없는데요?"**

설명서를 떼어 버렸으니 모를 수밖에요. 지운 `#include <stdio.h>`를 다시 적어 주세요.

<details markdown="1">
<summary>맞혀 보기: printf를 pritnf로 잘못 치면 뭐라고 할까요?</summary>

```text
implicit declaration of function 'pritnf'; did you mean 'printf'?
```

설명서를 다 뒤져도 pritnf는 없으니 이번에도 모르는 이름이래요. 그런데 뒤에 한마디가 더 붙었어요. "혹시 printf 말한 거예요?" 눈치가 꽤 빨라요. 직접 바꿔 봤다면 `printf`로 돌려놓고 다음으로 가세요.

</details>

## 두 번째 비밀: 조각 맞추기

설명서에는 **부르는 법**만 있고 printf 자체는 없어요. 요리책에 "오븐에 구우세요"라고 적혀 있어도 책에서 오븐이 나오지는 않는 것처럼요.

진짜 printf는 누가 이미 만들고 번역까지 해서 보관함에 넣어 뒀어요. 이 보관함을 **라이브러리**라고 해요. 번역가는 내 코드를 번역한 조각에 보관함에서 꺼낸 printf 조각을 끼워 맞춰요.

{% include art.html f="c-from-scratch/21-link" cap="① 보관함에서 printf 조각을 꺼내 ② 내 조각에 끼우면 ③ hello.exe가 완성돼요. 이 일을 '링크'라고 불러요." %}

그러니까 ▷를 한 번 누르면 번역가는 세 가지를 차례로 해요. 설명서를 붙이고, 번역하고(**컴파일**), 조각을 맞춰요(**링크**).

{% include art.html f="c-from-scratch/21-three" cap="① 설명서를 붙이고 ② 번역하고 ③ 조각을 맞추면 hello.exe가 생겨요." %}

## 시작 조각을 숨기면

조각이 모자라면 어떻게 될까요? `main`을 `mian`으로 바꿔 보세요. 글자 두 개의 자리만 바꾼 거예요.

```c
int mian(void) {
```

▷를 누르면 아까와 전혀 다른 말이 나와요.

{% include shot.html src="/assets/img/c-from-scratch/21/play/3-1-mian.webp" w=778 h=392 alt="main을 mian으로 바꾸고 실행한 VS Code. 빨간 상자 1은 코드의 mian(void), 2는 문제 목록의 undefined reference to `WinMain'이다." cap="① 글자 두 개를 바꿨을 뿐인데 ② 이번에는 WinMain을 못 찾겠대요. 코드에는 빨간 물결도 없어요." %}

우리가 만드는 프로그램은 **`main`에서 시작해요.** `mian`도 이름으로는 아무 문제가 없어서 번역은 잘 끝났어요. 그런데 조각을 맞추려고 보니 시작 조각이 없어요. 그래서 창을 띄우는 Windows 프로그램의 시작 조각인 `WinMain`이라도 있나 찾아봤는데, 그것도 없어서 에러가 난 거예요.

문제 탭에 `crtexewin.c`라는 낯선 파일 이름이 보여도 놀라지 마세요. 내 파일이 아니라, 보관함에서 시작 조각을 찾던 쪽의 파일 이름이에요.

{% include art.html f="c-from-scratch/21-mian" cap="main이 들어갈 자리가 비어 있어서, 어디서 시작할지 몰라요." %}

`undefined reference`는 **"그 이름의 조각을 못 찾았어요"**라는 뜻이에요. 이 말이 보이면 세미콜론 같은 것보다 **함수 이름**을 먼저 보세요. 한 글자만 달라도 번역가에게는 다른 조각이에요.

다 봤으면 `main`으로 돌려놓고 ▷를 눌러서 "안녕!"이 다시 나오는지 확인하세요.

<div class="try" markdown="1">

## 해 보기 {#해-보기}

세 친구가 에러를 만났어요. 셋 중 어디에서 걸렸을까요? 설명서 붙이기, 번역, 조각 맞추기 가운데서 골라 보세요. 같은 답이 두 번 나올 수도 있어요.

1. `expected ';' before 'return'`
2. ``undefined reference to `WinMain'``
3. `implicit declaration of function 'printf'`

<details markdown="1">
<summary>답 보기</summary>

1. **번역.** 1편에서 본 마침표 `;`가 빠진 거예요.
2. **조각 맞추기.** `main`을 잘못 쳤는지 봐요.
3. **번역.** `#include` 줄이 없으면 붙일 것이 없으니 그냥 지나가요. 번역하다가 `printf`를 만나서야 모르는 이름이라고 걸려요. 고칠 곳은 맨 윗줄이에요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- ▷를 누르면 설명서 붙이기 → 번역(**컴파일**) → 조각 맞추기(**링크**)를 거쳐 `hello.exe`가 생겨요.
- `#include <stdio.h>`는 `printf`나 `scanf`를 부르는 법이 적힌 설명서를 붙여 달라는 줄이에요.
- `implicit declaration of function` → 모르는 이름이래요. `#include`를 빼먹었는지, 이름을 잘못 쳤는지, 내가 만든 함수를 `main` 아래에 적었는지 봐요.
- `undefined reference to` → 조각을 못 찾았대요. `WinMain`이 보이면 `main`이 없거나 이름을 잘못 친 거예요. 다른 이름이면 그 함수를 정말 만들었는지 봐요.
- 우리가 만드는 프로그램은 `main`에서 시작해요.

</div>

조각을 이어 붙일 수 있다면, 내 코드도 여러 조각으로 나눠 쓸 수 있지 않을까요? 다음 글에서는 길어진 프로그램을 파일 두 개로 나눠 봐요.
