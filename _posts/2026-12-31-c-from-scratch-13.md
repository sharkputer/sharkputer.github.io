---
title: "C언어 처음부터 13편 — 포인터: 상자가 있는 곳 적어 두기"
date: 2026-12-31 15:00:00 +0900
categories: [C언어]
tags: [c, 포인터, 주소, NULL, 역참조]
series: c-from-scratch
series_order: 13
scene: "사탕 아래에 이상한 번호가 나와요"
format: story
audience: 3편의 scanf에서 &가 왜 붙는지 궁금했던 사람. 포인터의 *와 &가 헷갈리거나, 포인터를 썼더니 프로그램이 꺼져서 찾아온 사람
keywords: [C언어 포인터, 포인터 개념, 주소 연산자, 포인터 역참조, 초기화 안 된 포인터, NULL 포인터]
description: 상자가 있는 곳을 화면에 찍어 보고, 그 주소를 적어 둔 지도로 상자를 찾아가요. 3편의 & 기호가 하던 일이 보여요.
guide: >-
  상자의 주소가 무엇인지, 주소를 담는 상자인 포인터(이 글에서는 지도라고도 불러요)로 무엇을 할 수 있는지 배워요.
  포인터를 썼더니 프로그램이 꺼져서 왔다면 [여기](#안-정한-지도)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(사람, 지도, 집, 빈터, 상자) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "Pointer declaration"
    url: https://en.cppreference.com/w/c/language/pointer
    note: "포인터는 다른 상자의 주소를 담고, NULL이거나 정하지 않은 포인터를 따라가면 안 된다는 근거"
  - title: "Member access operators"
    url: https://en.cppreference.com/w/c/language/operator_member_access
    note: "&는 주소를 얻고, *는 그 주소에 있는 상자로 간다는 근거"
  - title: "printf"
    url: https://en.cppreference.com/w/c/io/fprintf
    note: "%p는 주소를 찍는 빈칸이고 void * 를 받는다는 근거"
---

3편에서 `scanf`에 `&candy`를 적었죠. `&`는 **상자가 있는 곳**이라고만 하고 넘어갔어요. 정말 어디에 있는지 화면에 찍어 볼까요? `map.c`를 새로 만들어서 실행해 보세요. 처음 보는 `%p`는 바로 아래에서 알려 드릴게요.

{% include pic.html src="/assets/img/c-from-scratch/13/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 map.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 map.c로 치고 Enter." %}

```c
#include <stdio.h>

int main(void) {
    int candy = 7;

    printf("%d개\n", candy);
    printf("%p\n", (void *)&candy);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/13/play/2-1-where.webp" w=778 h=428 alt="map.c를 실행한 VS Code. 빨간 상자 1은 실행 버튼, 2는 터미널의 7개, 3은 코드의 &candy, 4는 터미널의 7개 아래에 나온 열여섯 자리 주소다." cap="① 버튼을 눌렀더니 ② 7개가 나오고, ③ &candy를 찍은 줄에서는 ④ 이상한 번호가 나왔어요." %}

아래 줄은 사탕 개수가 아니에요. 여러분 화면에는 다른 번호가 나올 거예요. 한 번 더 실행하면 또 바뀌고요.

## 상자에도 주소가 있어요

컴퓨터 속에는 아주 많은 칸이 있고, 칸마다 번지수가 붙어 있어요. `int candy`라고 쓰면 컴퓨터가 빈자리를 골라 상자를 놓아 줘요. 그 자리의 번지수가 **주소**예요. 실행할 때마다 새로 고르니까 주소도 달라져요.

주소는 숫자 0부터 9에 알파벳 A부터 F까지 섞어서 적어요. 길어 보이지만 그냥 번지수라서, 읽을 줄 몰라도 괜찮아요. 그림에는 끝의 네 글자만 적을게요.

{% include art.html f="c-from-scratch/13-house" cap="candy는 안에 든 것, &candy는 있는 곳이에요." %}

`%p`는 주소를 찍는 빈칸이에요. 앞에 붙은 `(void *)`는 "어떤 상자인지는 상관없고 자리만 찍어 줘"라는 표시인데, 지금은 따라 적기만 하면 돼요.

## 주소를 담는 상자

번지수를 알면 찾아갈 수 있죠. 그래서 C에는 **주소를 담는 상자**가 따로 있어요. 이걸 **포인터**라고 해요. 보물이 있는 곳을 적어 둔 지도 같은 거예요. `map.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    int candy = 7;
    int *map = &candy;

    printf("%d개\n", *map);
    *map = 10;
    printf("%d개\n", candy);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/13/play/3-1-follow.webp" w=778 h=448 alt="지도로 상자를 찾아가는 코드를 실행한 화면. 빨간 상자 1은 코드의 int *map = &candy, 2는 터미널의 7개, 3은 코드의 *map = 10, 4는 터미널의 10개다." cap="① 지도에 candy의 주소를 적었더니 ② 찾아가서 7을 꺼내 오고, ③ 10을 넣었더니 ④ candy가 10이 됐어요." %}

`candy = 10`이라고 쓴 줄은 없어요. 그런데 `candy`가 바뀌었어요.

{% include art.html f="c-from-scratch/13-map" cap="map에는 사탕이 아니라, candy가 있는 곳이 들어 있어요." %}

`int *map`은 "`int` 상자의 주소를 담을 `map`을 만들어라"라는 말이에요. 만들 때 붙인 `*`가 '주소를 담는 상자'라는 표시예요. 그리고 `&candy`로 `candy`의 주소를 넣었어요.

만든 다음에 쓰는 `*map`은 조금 달라요. **지도를 따라가면 나오는 상자**를 뜻해요. `*map = 10;`을 차례로 보면 이래요.

{% include art.html f="c-from-scratch/13-follow" cap="① 주소를 보고 ② 찾아가서 ③ 거기 있는 상자에 넣어요." %}

1. `map`에 적힌 주소를 봐요.
2. 그 주소로 찾아가요. 거기에는 `candy` 상자가 있어요.
3. 그 상자에 10을 넣어요. 7은 사라져요.

헷갈리면 이 표로 돌아오세요.

| 이렇게 쓰면 | 이런 뜻이에요 | 지금 들어 있는 것 |
|---|---|---|
| `candy` | 상자에 든 것 | 10 |
| `&candy` | 상자가 있는 곳 | 주소 |
| `map` | 지도에 적힌 것 | `candy`의 주소 |
| `*map` | 지도를 따라가면 나오는 상자 | 10 |

### &를 빼면

`int *map = candy;`처럼 `&`를 빼고 실행하면 번역이 안 돼요. 문제 탭에 이런 에러가 떠요.

```text
initialization of 'int *' from 'int' makes pointer from integer without a cast
```

`candy`는 있는 곳이 아니라 안에 든 숫자예요. 주소를 적을 자리에 그냥 숫자를 적었다는 말이에요. `&`를 붙이면 돼요.

## 어디로 갈지 안 정한 지도 {#안-정한-지도}

이번에는 포인터, 그러니까 지도만 만들고 주소를 안 적어 볼게요. `map.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    int candy = 7;
    int *map;

    *map = 10;
    printf("%d개\n", candy);
    return 0;
}
```

제 화면에서는 이렇게 나왔어요. 여러분 화면에서는 다른 숫자가 나오거나, 아무것도 안 나오고 꺼질 수도 있어요.

```text
7개
```

`candy`는 7 그대로예요. 그럼 10은 어디로 갔을까요? **아무도 몰라요.** 문제 탭을 눌러 보면 번역가가 남긴 쪽지가 있어요.

{% include shot.html src="/assets/img/c-from-scratch/13/play/4-1-lost.webp" w=778 h=392 alt="주소를 안 적은 지도를 쓰고 문제 탭을 연 화면. 빨간 상자 1은 문제 탭, 2는 'map' is used uninitialized라는 경고 줄이다." cap="① 문제 탭에 ② map에 아무것도 안 넣고 썼다는 경고가 있어요." %}

{% include art.html f="c-from-scratch/13-lost" cap="주소를 안 적은 지도에는 아무 숫자나 들어 있어서, 엉뚱한 곳에 가요." %}

`uninitialized`는 처음 값을 안 넣었다는 뜻이에요. 그런 지도에는 무슨 숫자가 들어 있을지 몰라요. 그래서 조용히 넘어갈 때도, 다른 상자가 바뀔 때도, 프로그램이 꺼질 때도 있어요.

아직 갈 곳을 못 정했다면 대문자로 `NULL`을 넣어 두세요. **아무 데도 가리키지 않는다**는 표시예요. 그래도 따라가면 어떻게 될까요? `map.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    int candy = 7;
    int *map = NULL;

    printf("출발!\n");
    *map = 10;
    printf("%d개\n", candy);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/13/play/4-2-null.webp" w=778 h=430 alt="NULL을 따라간 코드를 실행한 화면. 빨간 상자 1은 코드의 = NULL, 2는 터미널에 나온 마지막 글자 출발!이다." cap="① 아무 데도 안 가리키는 지도를 따라갔더니 ② 출발!까지만 나오고 꺼졌어요." %}

꺼지는 게 더 나쁜 것 같지만 반대예요. 엉뚱한 상자를 몰래 바꾸는 것보다, 그 자리에서 꺼지는 쪽이 어디가 잘못됐는지 찾기 쉬워요. 갈 곳이 있는지 모를 때는 먼저 물어보고 따라가면 돼요. 물어볼 때는 지도에 적힌 것을 보니까 `*`를 안 붙여요.

```c
    if (map != NULL) {
        *map = 10;
    }
```

`*map = 10;`이 있던 자리에 이걸 넣으면, 꺼지지 않고 `출발!` 다음에 `7개`까지 나와요.

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 내 상자 `me`에는 7개, 친구 상자 `pal`에는 3개가 들어 있어요. 지도 `map` **하나로** 내 사탕 두 개를 친구에게 옮겨서 둘 다 5개로 만들어 보세요. 옮길 때는 `*map`만 써요. 지도에 적힌 주소는 `map = &pal;`처럼 언제든 바꿔 적을 수 있어요.
2. `scanf`로 대답을 받아서 `candy`에 넣어요. 이때 `&candy` 대신 지도 `map`을 건네 보세요. `&`를 붙여야 할까요?

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int me = 7;
    int pal = 3;
    int *map = &me;

    *map = *map - 2;
    map = &pal;
    *map = *map + 2;
    printf("나는 %d개, 친구는 %d개\n", me, pal);
    return 0;
}
```

```text
나는 5개, 친구는 5개
```

주소를 바꿔 적을 때는 `map`, 상자에 든 것을 바꿀 때는 `*map`이에요.

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int candy;
    int *map = &candy;

    printf("사탕이 몇 개예요? ");
    scanf("%d", map);
    printf("%d개\n", candy);
    return 0;
}
```

```text
사탕이 몇 개예요? 12
12개
```

`&`가 필요 없어요. `scanf`가 받고 싶은 건 주소인데, `map`에는 이미 주소가 들어 있거든요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 상자마다 주소가 있어요. `&candy`는 `candy`가 있는 곳이에요.
- 포인터는 주소를 담는 상자예요. `int *map = &candy;`처럼 만들어요.
- `*map`은 주소를 따라가면 나오는 상자예요. 꺼낼 수도, 넣을 수도 있어요.
- 주소를 안 적은 포인터는 따라가면 안 돼요. 갈 곳이 없으면 `NULL`을 넣고, 쓰기 전에 확인해요.

</div>

지도 하나로 상자 하나를 찾아갔어요. 그럼 칸이 일곱 개인 상자는 어떻게 찾아갈까요? 점원에게 일주일 치 사탕을 더해 달라고 맡겼더니, 모두 8개래요.
