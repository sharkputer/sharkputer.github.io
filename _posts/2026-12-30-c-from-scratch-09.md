---
title: "C언어 처음부터 9편 — 범위와 static: 손님이 늘 1명이래요"
date: 2026-12-30 13:10:00 +0900
categories: [C언어]
tags: [c, 지역 변수, static, 변수 범위, 전역 변수]
series: c-from-scratch
series_order: 9
scene: "손님이 몇 명이 와도 1명이래요"
format: story
audience: 8편에서 함수를 만들어 본 사람. 함수 안에서 센 값이 자꾸 처음으로 돌아가거나 undeclared 에러가 나서 찾아온 사람
keywords: [C언어 변수 범위, 지역 변수, static 변수, undeclared first use in this function, 전역 변수]
description: 손님이 셋이나 왔는데 점원은 늘 1명이래요. 상자가 언제 생기고 언제 사라지는지 알아보고, 서랍에 넣어 남겨 둬요.
guide: >-
  중괄호 안에서 만든 상자는 어디까지 쓸 수 있는지, 언제 사라지는지 겪어 봐요.
  undeclared 에러가 나서 왔다면 [여기](#밖에서-부르면)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(사람, 점원, 책상, 상자) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "Scope"
    url: https://en.cppreference.com/w/c/language/scope
    note: "중괄호 안에서 만든 이름은 그 중괄호가 끝나면 못 쓴다는 근거"
  - title: "Storage duration"
    url: https://en.cppreference.com/w/c/language/storage_duration
    note: "중괄호를 나가면 상자가 치워지고, static은 처음 한 번만 값을 넣고 끝까지 남는다는 근거"
---

사탕 가게에 손님이 왔어요. 점원에게 "손님이 한 명 들어올 때마다 하나씩 더해서, 지금까지 몇 명인지 알려 줘"라고 맡겼어요. `guest.c`를 새로 만들어서 손님 셋을 들여보내 봐요.

{% include pic.html src="/assets/img/c-from-scratch/09/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 guest.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 guest.c로 치고 Enter." %}

```c
#include <stdio.h>

int come_in(void) {
    int count = 0;

    count++;
    return count;
}

int main(void) {
    printf("손님 %d명\n", come_in());
    printf("손님 %d명\n", come_in());
    printf("손님 %d명\n", come_in());
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/09/play/2-1-one.webp" w=778 h=486 alt="guest.c를 실행한 VS Code. 빨간 상자 1은 실행 버튼, 2는 첫 줄 손님 1명, 3은 셋째 줄 손님 1명이다." cap="① 버튼을 눌렀더니 ② 첫 손님도 1명, ③ 셋째 손님도 1명이래요." %}

{% include art.html f="c-from-scratch/09-one" cap="세 명이 줄을 섰는데 점원은 매번 1명이래요." %}

`count++`가 분명히 있는데 왜 안 늘어날까요?

## 일을 마치면 책상을 치워요

함수 안에서 만든 상자는 **그 함수가 일하는 동안에만** 있어요. 점원은 불릴 때마다 책상 위에 `count` 상자를 새로 꺼내고, 0을 넣고, 1을 더해서 답을 돌려줘요. 그리고 책상을 깨끗이 치워요.

{% include art.html f="c-from-scratch/09-desk" cap="① 상자를 꺼내 일하고 ② 답을 돌려주면 ③ count 상자도 사라져요." %}

다음 손님이 오면 또 새 상자를 꺼내서, 적힌 대로 0을 넣고 시작해요. 그러니 열 번을 불러도 1명이에요.

## 밖에서 부르면 {#밖에서-부르면}

상자가 어디까지 사는지는 **중괄호**가 정해요. `{` 안에서 만든 상자는 짝이 맞는 `}`까지만 쓸 수 있어요. 함수뿐 아니라 `for`도 마찬가지예요.

지금까지는 `int i;`를 먼저 만들고 `for`를 썼죠. 사실은 `for`의 소괄호 `( )` 안에서 바로 만들 수도 있어요. 이렇게 만든 `i`는 그 `for`가 끝나는 `}`까지만 살아요. 그럼 `for`가 끝난 뒤에 `i`를 부르면 어떻게 될까요? `guest.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 3; i++) {
        printf("%d번 손님\n", i);
    }
    printf("마지막은 %d번\n", i);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/09/play/3-1-out.webp" w=778 h=414 alt="for 밖에서 i를 쓴 코드를 실행한 화면. 빨간 상자 1은 for가 끝난 뒤 printf에 쓴 i, 2는 문제 탭의 둘째 줄 i undeclared (first use in this function)다. 첫째 줄은 식별자 i가 정의되어 있지 않다는 한글이다." cap="① for 밖에서 i를 불렀더니 ② i라는 상자는 만든 적이 없다고 해요." %}

`undeclared`는 만들었다고 알려 준 적이 없다는 뜻이에요. 문제 탭에 같이 뜬 한글 줄도 같은 말이에요. 이건 경고가 아니라 에러라서, 고칠 때까지 실행되지 않아요. `i`는 `for`가 끝나는 중괄호에서 이미 사라졌거든요. 밖에서도 쓸 값이면 상자를 **밖에서** 만들어요. 이렇게 바꾸면 잘 돼요.

```c
#include <stdio.h>

int main(void) {
    int last = 0;

    for (int i = 1; i <= 3; i++) {
        printf("%d번 손님\n", i);
        last = i;
    }
    printf("마지막은 %d번\n", last);
    return 0;
}
```

```text
1번 손님
2번 손님
3번 손님
마지막은 3번
```

거꾸로, `for` 안에서만 쓸 상자는 `for` 안에서 만드는 게 좋아요. 다른 곳에서 실수로 건드릴 일이 없으니까요. 그래서 앞으로는 `for (int i = 1; …)`처럼 쓸게요.

## 이름이 같아도 다른 상자

함수 하나를 방 하나라고 생각해 보세요. 방이 다르면 같은 이름을 또 써도 돼요. 이번에는 `main`에도 `count`를 만들고 100을 넣어 둘게요. `guest.c`를 이걸로 바꾸고 실행해 보세요. `come_in`의 `count`가 1이 되면 `main`의 `count`도 바뀔까요?

```c
#include <stdio.h>

int come_in(void) {
    int count = 0;

    count++;
    return count;
}

int main(void) {
    int count = 100;

    come_in();
    printf("main의 count는 %d\n", count);
    return 0;
}
```

```text
main의 count는 100
```

100 그대로예요. `come_in`이 돌려준 1은 받아서 쓰지 않았고요. 이름만 같을 뿐, 서로 다른 방에 있는 다른 상자예요.

{% include art.html f="c-from-scratch/09-rooms" cap="main의 count와 come_in의 count는 남남이에요." %}

그래서 함수를 만들 때 다른 함수에서 쓴 이름과 겹칠까 봐 걱정하지 않아도 돼요.

## 서랍에 넣어 두기

이제 손님을 제대로 세어 봐요. `guest.c`를 이 글 맨 처음의 손님 세는 코드로 돌려놓고, `come_in` 안에서 `count`를 만드는 줄 맨 앞에 `static`을 붙이세요.

```c
    static int count = 0;
```

{% include shot.html src="/assets/img/c-from-scratch/09/play/4-1-static.webp" w=778 h=486 alt="count 앞에 static을 붙이고 실행한 화면. 빨간 상자 1은 코드의 static, 2는 터미널의 손님 3명이다." cap="① static 하나 붙였더니 ② 3명까지 제대로 세요." %}

`static`을 붙인 상자는 책상 위가 아니라 **서랍**에 넣어 두는 거예요. 책상을 치워도 서랍 속 상자는 남아요.

{% include art.html f="c-from-scratch/09-drawer" cap="다음에 부르면 서랍 속 숫자부터 이어서 세요." %}

`= 0`은 프로그램이 시작할 때 **딱 한 번만** 해요. 그래서 부를 때마다 0으로 돌아가지 않아요. 대신 프로그램을 껐다 켜면 서랍도 새것이라 다시 0부터예요.

남아 있다고 아무 데서나 꺼낼 수 있는 건 아니에요. 서랍은 `come_in`의 책상에 달려 있어서, `count`라고 부를 수 있는 곳은 여전히 `come_in` 안뿐이에요.

<details markdown="1">
<summary>더 알아보기: 모두가 같이 쓰는 상자</summary>

상자를 어느 중괄호에도 넣지 않고 `#include` 아래에 만들면, 그 뒤에 있는 모든 함수가 같이 써요. 이런 걸 **전역 변수**라고 해요.

```c
#include <stdio.h>

int count = 0;

void come_in(void) {
    count++;
}

int main(void) {
    come_in();
    come_in();
    come_in();
    printf("손님 %d명\n", count);
    return 0;
}
```

```text
손님 3명
```

편해 보이지만 조심하세요. 아무나 바꿀 수 있어서, 숫자가 이상할 때 누가 언제 바꿨는지 찾기 어려워요. 꼭 필요할 때만 써요.

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 가게가 지금까지 번 돈을 더해 보세요. 물건값을 건네면 여태 번 돈을 모두 더해서 돌려주는 함수 `sell`을 만들면 돼요. `sell(500)`, `sell(300)`, `sell(1000)`을 차례로 부르면 500, 800, 1800이 나와야 해요.
2. 7편에서 `* `를 줄 맞춰 찍었죠? 그걸 함수 `pack`으로 만들어 보세요. `pack(3, 4)`는 세 줄에 네 칸, `pack(2, 6)`은 두 줄에 여섯 칸이에요. 줄과 칸을 세는 상자는 `for` 안에서 만들어 보세요.

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

int sell(int price) {
    static int total = 0;

    total = total + price;
    return total;
}

int main(void) {
    printf("지금까지 %d원\n", sell(500));
    printf("지금까지 %d원\n", sell(300));
    printf("지금까지 %d원\n", sell(1000));
    return 0;
}
```

```text
지금까지 500원
지금까지 800원
지금까지 1800원
```

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

void pack(int rows, int cols) {
    for (int row = 1; row <= rows; row++) {
        for (int col = 1; col <= cols; col++) {
            printf("* ");
        }
        printf("\n");
    }
}

int main(void) {
    pack(3, 4);
    printf("\n");
    pack(2, 6);
    return 0;
}
```

```text
* * * *
* * * *
* * * *

* * * * * *
* * * * * *
```

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 상자는 만들어진 중괄호 안에서만 쓸 수 있어요.
- 함수 안의 상자는 부를 때마다 새로 생기고, 일이 끝나면 사라져요. 그래서 처음에 적어 둔 값부터 다시 시작해요.
- 방이 다르면 이름이 같아도 다른 상자예요.
- `static`을 붙이면 함수가 끝나도 값이 남아요. 처음 값은 딱 한 번만 넣고, 쓸 수 있는 곳은 그대로 그 함수 안이에요.

</div>

지금까지는 상자를 하나씩 만들어 썼어요. 그런데 일주일 동안 먹은 사탕을 날마다 적으려면 상자가 일곱 개나 필요해요. 다음에는 칸막이가 있는 상자를 만들어 볼게요.
