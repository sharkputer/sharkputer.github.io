---
title: "C언어 처음부터 22편 — 여러 파일: 고칠 곳을 찾느라 한참 걸려요"
date: 2027-01-01 22:30:00 +0900
categories: [C언어]
tags: [c, 헤더 파일, include, 여러 파일, pragma once]
series: c-from-scratch
series_order: 22
scene: "고칠 곳을 찾느라 한참 걸려요"
format: story
audience: 21편의 설명서와 조각 맞추기까지 읽은 사람. 길어진 프로그램을 파일 여러 개로 나누고 싶거나, 헤더 파일에 무엇을 적는지 몰라서 찾아온 사람
keywords: [C언어 헤더 파일 만들기, C언어 여러 파일, include 따옴표, pragma once, undefined reference]
description: 프로그램이 길어지면 고칠 곳을 찾는 데만 한참 걸려요. 파일 세 개로 나누고, 내 설명서(헤더 파일)를 붙여서 하나로 이어 봐요.
guide: >-
  길어진 프로그램을 `.h`와 `.c`로 나누고, 21편의 조각 맞추기를 내 파일로 해 봐요.
  헤더 파일에 무엇을 적는지 궁금해서 왔다면 [여기](#세-파일로-나눠요)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(번역가 gcc, 사람) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "GCC: Include Syntax"
    url: https://gcc.gnu.org/onlinedocs/cpp/Include-Syntax.html
    note: "따옴표는 지금 파일이 있는 폴더부터, 꺾쇠는 정해진 폴더에서 찾는다는 근거"
  - title: "GCC: Alternatives to Wrapper #ifndef"
    url: https://gcc.gnu.org/onlinedocs/cpp/Alternatives-to-Wrapper-_0023ifndef.html
    note: "#pragma once가 같은 파일을 한 번만 붙이게 한다는 근거"
  - title: "Phases of translation"
    url: https://en.cppreference.com/w/c/language/translation_phases
    note: "파일마다 따로 번역하고 마지막에 이어 붙인다는 근거"
---

19편의 손님 도시락으로 가게 프로그램을 만들었어요. 그런데 사탕 값을 500원에서 600원으로 올리려고 했더니, 500이 어디 있는지 위아래로 훑어야 했어요. 서른 줄 남짓인데도 이런데, 가게가 커져서 백 줄이 넘으면 고칠 곳을 찾느라 한참 걸리겠죠.

그래서 21편 끝에서 말한 것처럼 **파일을 나눠요.**

## 새 연습 폴더

지금까지 쓰던 `c-lecture` 폴더의 ▷는 **지금 열어 둔 파일 하나만** 번역해요. 파일을 나누면 여러 개를 모두 번역해서 이어 붙여야 하니까, 그렇게 설정해 둔 폴더를 새로 준비했어요.

[가게 연습 폴더 받기 (c-shop.zip)]({{ '/assets/files/c-shop.zip' | relative_url }}){: .get download="c-shop.zip"}

1편에서 `c-lecture`를 펼칠 때와 똑같이 하면 돼요. 이름만 달라요.

1. 받은 파일을 오른쪽 버튼으로 누르고 **압축 풀기**를 골라요. 폴더 칸을 지우고 `C:\c-shop`이라고 적어요.
2. VS Code에서 **파일(File) > 폴더 열기(Open Folder)...** 로 `C:\c-shop`을 열어요.
3. 위쪽 띠의 **관리(Manage)**를 누르고 **신뢰(Trust)**를 눌러요.

왼쪽 목록에서 `main.c`를 누르세요. 처음 여는 폴더라서 오른쪽 위 버튼이 다시 벌레 모양이에요. 1편에서처럼 옆의 작은 화살표(▾)를 눌러 **C/C++ 파일 실행(Run C/C++ File)**을 한 번 골라 주면, 그다음부터는 ▷로 바뀌어요.

{% include pic.html src="/assets/img/c-from-scratch/22/play/1-1-open.webp" w=1280 h=300 t="main.c와 ▾가 있는 곳" alt="c-shop 폴더를 연 VS Code 위쪽. 빨간 상자 1은 왼쪽 목록의 main.c, 2는 오른쪽 위 벌레가 붙은 버튼 옆의 화살표다." cap="① main.c를 누르고 → ② ▾를 눌러 C/C++ 파일 실행을 골라요." %}

`main.c`에는 이런 코드가 들어 있어요. 손님 도시락 틀, 일하는 점원 `add`와 `total`, 그리고 `main`이 모두 한 파일에 있죠.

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

    add(&list[0]);
    for (int i = 0; i < 3; i++) {
        printf("%s %d개 %d원\n", list[i].name, list[i].count, list[i].paid);
    }
    printf("오늘 번 돈은 %d원\n", total(list, 3));
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/22/play/2-1-one.webp" w=778 h=755 alt="파일 하나로 된 main.c를 실행한 화면. 빨간 상자 1은 터미널의 Jiu 3개 1500원, 2는 오늘 번 돈은 8000원이다." cap="① Jiu가 하나 더 사서 3개, ② 모두 8000원이에요." %}

## 세 파일로 나눠요 {#세-파일로-나눠요}

21편에서 `stdio.h`는 **부르는 법이 적힌 설명서**였고, 진짜 `printf`는 보관함에 따로 있었어요. 우리 파일도 똑같이 나눠요.

{% include art.html f="c-from-scratch/22-three" cap="guest.h에는 부르는 법, guest.c에는 하는 일, main.c에는 시키는 일을 적어요." %}

왼쪽 목록의 새 파일 아이콘으로 `guest.h`를 만들고 이렇게 적으세요. 설명서예요.

```c
#pragma once

struct guest {
    char name[20];
    int count;
    int paid;
};

void add(struct guest *who);
int total(const struct guest *list, int people);
```

함수는 첫 줄만 적고 중괄호 대신 `;`을 붙였어요. 이런 점원이 있고 이렇게 부르면 된다는 **소개**예요. 도시락 틀도 양쪽에서 다 쓰니까 여기에 적어요. 맨 윗줄 `#pragma once`는 이 설명서를 **한 번만 붙이라**는 말이에요.

같은 방법으로 `guest.c`를 만들고, 점원이 **하는 일**을 적어요. 여기서도 도시락 틀을 쓰니까 맨 위에 설명서를 붙여요.

```c
#include "guest.h"

void add(struct guest *who) {
    who->count = who->count + 1;
    who->paid = who->paid + 500;
}

int total(const struct guest *list, int people) {
    int sum = 0;

    for (int i = 0; i < people; i++) {
        sum = sum + list[i].paid;
    }
    return sum;
}
```

마지막으로 `main.c`를 이걸로 바꿔요. 틀과 점원이 빠져서 훨씬 짧아졌어요.

```c
#include <stdio.h>
#include "guest.h"

int main(void) {
    struct guest list[3] = {
        {"Jiu", 2, 1000},
        {"Minjun", 9, 4500},
        {"Sora", 4, 2000}
    };

    add(&list[0]);
    for (int i = 0; i < 3; i++) {
        printf("%s %d개 %d원\n", list[i].name, list[i].count, list[i].paid);
    }
    printf("오늘 번 돈은 %d원\n", total(list, 3));
    return 0;
}
```

다 적었으면 `main.c`에서 ▷를 눌러 보세요. 열어 둔 파일은 ▷를 누를 때 모두 저장돼요. 설명서인 `guest.h`를 보고 있을 때는 ▷가 안 나와요. 실행은 늘 `.c` 파일에서 해요.

{% include pic.html src="/assets/img/c-from-scratch/22/play/3-1-files.webp" w=420 h=220 t="파일이 세 개 있는 모습" alt="c-shop 폴더의 탐색기. 빨간 상자 1은 guest.c, 2는 guest.h, 3은 main.c다." cap="① guest.c ② guest.h ③ main.c가 나란히 있으면 돼요. shop.exe는 번역가가 만든 거예요." %}

{% include shot.html src="/assets/img/c-from-scratch/22/play/3-2-split.webp" w=778 h=580 alt="세 파일로 나눈 뒤 main.c를 실행한 화면. 빨간 상자 1은 코드의 #include &quot;guest.h&quot;, 2는 add(&amp;list[0]);, 3은 터미널의 오늘 번 돈은 8000원이다." cap="① 내 설명서를 붙이고 ② 점원을 불렀더니 ③ 아까와 똑같이 8000원이에요." %}

`#include`에 꺾쇠 `< >` 대신 **따옴표**를 썼어요. `<stdio.h>`는 번역가가 갖고 있는 설명서이고, `"guest.h"`는 **내 폴더에 있는** 설명서예요.

▷를 누르면 번역가는 이렇게 일해요.

{% include art.html f="c-from-scratch/22-link" cap="① 설명서를 양쪽에 붙이고 ② 파일마다 따로 번역하고 ③ 조각을 맞춰 shop.exe를 만들어요." %}

1. `main.c`와 `guest.c`에 각각 `guest.h`를 붙여요.
2. 파일마다 **따로** 번역해요. `main.c`를 번역할 때는 `add`가 무슨 일을 하는지 몰라요. 설명서를 보고 이렇게 부르면 된다는 것만 알아요.
3. 마지막에 두 조각을 맞춰서 `shop.exe` 하나로 만들어요.

## 이제 값을 올려요

사탕 값을 600원으로 올려 봐요. 점원이 하는 일은 `guest.c`에 있으니까 **그 파일만** 열면 돼요. `500`을 `600`으로 바꾸고 그 자리에서 ▷를 눌러요. 이 폴더에서는 어느 `.c`에서 눌러도 모두 같이 번역해요.

{% include shot.html src="/assets/img/c-from-scratch/22/play/4-1-price.webp" w=778 h=560 alt="guest.c의 500을 600으로 바꾸고 실행한 화면. 빨간 상자 1은 코드의 600, 2는 터미널의 Jiu 3개 1600원이다." cap="① guest.c에서 한 곳만 고쳤더니 ② 1000원이던 Jiu의 칸에 600원이 더해졌어요." %}

`main.c`는 건드리지 않았어요. 점원을 부르는 법은 그대로니까요. 다 봤으면 `500`으로 돌려놓으세요.

## 설명서에만 있는 점원

설명서에는 `total`이 있는데 하는 일이 없으면 어떻게 될까요? `guest.c`에서 `total`을 `totl`로 바꾸고 ▷를 눌러 보세요.

{% include shot.html src="/assets/img/c-from-scratch/22/play/5-1-totl.webp" w=778 h=432 alt="guest.c의 total을 totl로 바꾸고 실행한 화면. 빨간 상자 1은 코드의 totl, 2는 문제 탭의 main.c 아래 undefined reference to `total'이다." cap="① 이름 한 글자가 빠졌더니 ② total의 조각을 못 찾겠대요." %}

21편에서 본 `undefined reference`예요. 번역은 두 파일 다 잘 끝났어요. 설명서에 `total`이 있으니 `main.c`는 믿고 불렀고, `totl`도 이름으로는 문제가 없거든요. 조각을 맞출 때가 되어서야 `total`이 없다는 걸 알았어요.

에러는 `main.c`에 표시되지만 고칠 곳은 `guest.c`예요. 이 말이 보이면 **그 이름의 함수를 정말 적었는지, 철자가 같은지** 보세요. `total`로 돌려놓고 다시 실행되는지 확인하세요.

<details markdown="1">
<summary>더 알아보기: #pragma once를 빼면</summary>

설명서가 여러 개가 되면 설명서가 다른 설명서를 붙이는 일이 생겨요. 그러면 `guest.h`가 한 파일에 두 번 붙을 수 있어요.

우리 번역가(gcc 16)는 새 규칙으로 일해서, 똑같은 도시락 틀이 두 번 나와도 봐줘요. 그런데 예전 규칙으로 번역하면 이런 에러가 나요.

```text
guest.h:1:8: error: redefinition of 'struct guest'
```

'같은 이름의 틀을 두 번 정했다'는 말이에요. 어떤 규칙으로 번역해도 괜찮게 설명서 맨 윗줄에는 늘 `#pragma once`를 적어 두세요. 책이나 다른 사람 코드에서는 `#ifndef`, `#define`, `#endif` 세 줄로 같은 일을 하기도 해요.

</details>

<details markdown="1">
<summary>더 알아보기: 설명서에 하는 일까지 적으면</summary>

`add`와 `total`을 통째로 `guest.h`에 옮기면 이런 말이 나와요.

```text
multiple definition of `add'
```

'`add`가 여러 개'라는 뜻이에요. 설명서는 `main.c`와 `guest.c`에 모두 붙으니까, 번역한 조각 두 개에 똑같은 `add`가 하나씩 생겨요. 조각을 맞추려는데 어느 것을 써야 할지 모르는 거죠. 그래서 `.h`에는 **소개와 틀**만, 하는 일은 `.c` 한 곳에만 적어요.

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 손님 목록을 찍는 `for` 묶음을 점원 `print`로 만들어서 `guest.c`로 옮겨 보세요. `main.c`에서는 `print(list, 3);` 한 줄로 부르면 돼요. 세 파일을 모두 조금씩 고쳐야 해요. `guest.c`에서도 `printf`를 쓰게 되니, 어떤 설명서가 필요한지도 생각해 보세요.
2. 친구가 이런 에러를 만났어요. 처음 보는 말이 섞여 있어도 괜찮아요. 어느 파일을 봐야 할까요?
   - `gest.h: No such file or directory`
   - `implicit declaration of function 'total'`
   - ``undefined reference to `add'``

<details markdown="1">
<summary>1번 답 보기</summary>

`guest.h`의 맨 아래에 소개를 한 줄 더 적어요.

```c
void print(const struct guest *list, int people);
```

`guest.c`에는 `printf`를 쓰니까 맨 윗줄에 `#include <stdio.h>`를 적고, 맨 아래에 하는 일을 적어요.

```c
void print(const struct guest *list, int people) {
    for (int i = 0; i < people; i++) {
        printf("%s %d개 %d원\n", list[i].name, list[i].count, list[i].paid);
    }
}
```

`main.c`의 `for` 묶음 자리에는 한 줄만 남아요.

```c
    print(list, 3);
```

결과는 아까와 같아요.

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

- `gest.h: No such file or directory` → 그런 파일이 없대요. 에러가 표시된 `.c` 파일에서 `#include` 줄의 따옴표 안을 봐요. `guest`에서 `u`가 빠졌어요.
- `implicit declaration of function 'total'` → 번역하다가 모르는 이름을 만났어요. `guest.h`에 `total`의 소개가 있는지, `main.c`에 `#include "guest.h"`가 있는지 봐요.
- ``undefined reference to `add'`` → 번역은 끝났는데 조각이 없어요. `guest.c`에 `add`가 하는 일을 적었는지 봐요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 설명서 `.h`에는 **틀과 소개**(함수 첫 줄에 `;`), `.c`에는 **하는 일**을 적어요.
- 내 폴더의 설명서는 `#include "guest.h"`처럼 **따옴표**로 붙여요.
- 설명서 맨 윗줄에는 `#pragma once`를 적어요.
- 파일마다 따로 번역한 다음 조각을 맞춰요. 소개만 있고 하는 일이 없으면 `undefined reference`가 나와요.

</div>

이제 고칠 곳은 금방 찾아요. 에러가 나면 번역가가 어디인지도 알려 주고요. 그런데 에러는 하나도 없는데 **답이 틀리면** 어디를 봐야 할까요?
