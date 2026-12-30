---
title: "C언어 처음부터 3편 — 입력 받기: 컴퓨터가 먼저 물어보게 하기"
date: 2026-12-29 16:35:00 +0900
categories: [C언어]
tags: [c, scanf, 입력 버퍼, visual-studio, c4996]
series: c-from-scratch
series_order: 3
scene: "대답도 안 했는데 지나가 버렸어요"
format: story
audience: 2편에서 사탕을 상자에 담아 본 사람. scanf가 입력을 안 기다리고 지나가서 찾아온 사람
keywords: [C언어 입력 받기, scanf 사용법, scanf & 이유, scanf 입력 건너뜀, C4996]
description: 사탕 개수가 바뀔 때마다 코드를 고치는 건 귀찮아요. 컴퓨터가 "몇 개예요?" 하고 먼저 물어보게 만들어요.
guide: >-
  사탕 프로그램이 질문을 하게 만들고, 중간에 나타나는 수수께끼 하나를 같이 풀어요.
  복습하러 왔다면 맨 끝의 [오늘 배운 것](#오늘-배운-것)만, Visual Studio의 C4996 에러 때문에 왔다면 [이 상자](#c4996)만 보세요.
history:
  - version: "1"
    date: 2026-12-29
    note: 처음 공개
    env: Windows 11 · VS Code 1.151.0 · C/C++ 확장 1.35.6 · MSYS2 gcc 16.2.0(Rev7) · Visual Studio 2026(MSVC 19.51)
made:
  tool: Claude Code 2.1.354(VS Code 확장)·2.1.358(Hide), Antigravity 1.6.4·1.6.5(검토, 그림)
  ai:
    - model: opus-5.6-xhigh
      did: 글 쓰기, 비유 그림 구성하기(종이, 말풍선, 화살표, 배치), VS Code에서 버튼으로 실행해 화면 찍기, C4996 화면 찍기
    - model: opus-5.5-xhigh
      did: 처음 초안 쓰기, C4996 조사
    - model: gemini-image
      did: 비유 그림에 나오는 캐릭터와 물건(번역가 gcc, 사람, 컴퓨터, 상자, 사탕 등) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 버튼으로 실행하기, 원리를 그림으로 보여 주기, 처음 배우는 사람이 흥미를 잃지 않게 쓰기라는 방향을 정하고, 번역가 캐릭터와 그림체를 골랐어요.
sources:
  - title: "scanf, fscanf, sscanf, scanf_s, fscanf_s, sscanf_s"
    url: https://en.cppreference.com/w/c/io/fscanf
    note: "%c는 %d와 달리 앞의 Enter와 띄어쓰기를 건너뛰지 않는 근거"
  - title: "Compiler Warning (level 3) C4996"
    url: https://learn.microsoft.com/en-us/cpp/error-messages/compiler-warnings/compiler-warning-level-3-c4996
    note: "C4996의 뜻과 _CRT_SECURE_NO_WARNINGS"
---

2편에서는 사탕 개수를 바꿀 때마다 코드를 고쳤어요. 12개가 되면 고치고, 20개가 되면 또 고치고. 친구에게 이 프로그램을 주면 친구도 코드를 고쳐야 해요.

컴퓨터가 먼저 물어봐 주면 어떨까요?

{% include art.html f="c-from-scratch/03-ask" cap="묻고, 듣고, 대답하기. 오늘 만들 프로그램이에요." %}

## 물어보고 기다리기

`c-lecture` 폴더에 `ask.c`를 새로 만들고, 아래 코드를 복사해 넣으세요.

{% include pic.html src="/assets/img/c-from-scratch/03/play/2-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 ask.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 ask.c로 치고 Enter. candy.c를 만들던 그 자리예요." %}

```c
#include <stdio.h>

int main(void) {
    int candy;

    printf("사탕이 몇 개예요? ");
    scanf("%d", &candy);

    printf("둘이 나누면 %d개씩, %d개 남아요\n", candy / 2, candy % 2);
    return 0;
}
```

▷를 누르면 아래쪽 터미널에 질문만 나오고 멈춰요.

{% include shot.html src="/assets/img/c-from-scratch/03/play/2-2-wait.webp" w=778 h=392 alt="ask.c를 실행한 VS Code. 빨간 상자 1은 오른쪽 위 실행 버튼, 2는 아래 터미널에 나온 '사탕이 몇 개예요?'다. 그 뒤로는 아무것도 나오지 않았다." cap="① 버튼을 누르면 ② 질문만 나와요. 위쪽에 생긴 작은 버튼 줄은 '아직 실행 중'이라는 표시예요." %}

고장 난 게 아니에요. **내 대답을 기다리는 중이에요.** 터미널 안을 한 번 누르고, `12`를 친 다음 <kbd>Enter</kbd>를 눌러 주세요.

{% include shot.html src="/assets/img/c-from-scratch/03/play/2-3-twelve.webp" w=778 h=428 alt="터미널에 12라고 대답한 화면. 빨간 상자 1은 질문 뒤에 친 12, 2는 그 아래에 나온 '둘이 나누면 6개씩, 0개 남아요'다." cap="① 내가 친 대답을 듣고 ② 바로 나눠 줬어요." %}

한 번 더 ▷를 누르고 이번에는 `7`이라고 대답해 보세요.

```text
사탕이 몇 개예요? 7
둘이 나누면 3개씩, 1개 남아요
```

대답이 달라졌는데 코드는 한 글자도 안 고쳤어요.

마지막 `printf`에는 빈칸 `%d`가 두 개예요. 뒤에 적은 순서대로 하나씩 채워져요.

## 받아서 넣는 scanf

새로 나온 `scanf`는 '스캔에프'라고 읽어요. `printf`와 하는 일이 반대예요.

{% include art.html f="c-from-scratch/03-ways" cap="따옴표 안의 %d는 둘 다 '통째로 된 숫자'라는 뜻이에요." %}

`int candy;` 줄에는 `= 7`이 없죠. 몇 개를 넣을지는 대답을 들어야 아니까 상자만 먼저 만들어 둔 거예요.

## &는 상자가 있는 곳

그런데 `scanf`에서는 `candy`가 아니라 `&candy`라고 썼어요. `&`는 왜 붙을까요?

scanf를 택배 기사라고 생각해 보세요. 물건을 넣어 주려면 상자에 뭐가 들었는지는 몰라도 돼요. **상자가 어디 있는지**를 알아야 해요.

{% include art.html f="c-from-scratch/03-address" cap="candy는 상자에 든 것, &candy는 상자가 있는 곳이에요." %}

`printf`는 상자에 든 것을 보여 주기만 하니까 `&`가 없어도 됐던 거예요.

### 일부러 빼 보기

`&`를 지우고 ▷를 누른 다음 `12`라고 대답해 보세요.

```text
사탕이 몇 개예요? 12
```

여기서 끝이에요. 대답을 듣자마자 프로그램이 꺼져 버렸어요. 있는 곳 대신 엉뚱한 숫자를 받아 들고 **없는 집을 찾아간** 거예요.

사실 번역가 gcc가 번역하면서 미리 쪽지를 남겼어요. 터미널 왼쪽의 **문제(Problems)** 탭에 작은 숫자가 생겼죠? 그 탭을 누르면 이런 말이 있어요.

```text
format '%d' expects argument of type 'int *', but argument 2 has type 'int'
```

{% include pic.html src="/assets/img/c-from-scratch/03/play/3-2-warning.webp" w=778 h=414 t="쪽지가 있는 곳" alt="& 없이 실행한 뒤 문제 탭을 연 VS Code. 빨간 상자 1은 숫자 2가 붙은 문제 탭, 2는 format '%d' expects argument of type 'int *'로 시작하는 줄이다." cap="① 문제 탭 → ② 노란 세모가 붙은 줄. 윗줄은 '아직 아무것도 안 넣은 candy를 꺼내 썼어요'라는 말이에요." %}

"상자가 있는 곳(`int *`)이 와야 하는데 그냥 숫자(`int`)가 왔어요." 이런 **warning(경고)**은 번역은 해 주지만 아무래도 이상하다는 뜻이에요. 프로그램이 까닭 없이 꺼지면 경고부터 찾아보세요.

`&`를 다시 넣어 두고요. '상자가 있는 곳' 이야기는 포인터를 배울 때 다시 나와요.

## 두 번 물어보기

사람 수도 물어보면 진짜 쓸 만한 프로그램이 돼요. `ask.c`를 이렇게 바꿔 보세요.

```c
#include <stdio.h>

int main(void) {
    int candy;
    int people;

    printf("사탕이 몇 개예요? ");
    scanf("%d", &candy);
    printf("몇 명이 나눠요? ");
    scanf("%d", &people);

    printf("한 사람에 %d개씩, %d개 남아요\n", candy / people, candy % people);
    return 0;
}
```

```text
사탕이 몇 개예요? 45
몇 명이 나눠요? 12
한 사람에 3개씩, 9개 남아요
```

이제 친구에게 줘도 돼요. 코드를 몰라도 대답만 하면 되니까요.

<details markdown="1">
<summary>짓궂게 0명이라고 대답하면?</summary>

대답하자마자 꺼져요. 0명에게 나눠 주라는 말은 컴퓨터도 할 수가 없거든요. "0명이면 나누지 마"라고 미리 일러두는 방법은 나중에 '만약에'를 배울 때 해 볼 거예요.

</details>

## 대답도 안 했는데 지나갔어요

이번에는 숫자 말고 `y`나 `n` 같은 글자로 대답을 받아 볼까요? 영어 글자 하나를 담는 상자는 `char`, 빈칸은 `%c`예요. 한글은 한 글자도 이 상자보다 커서, 나중에 '문자열'에서 따로 만나요. `ask.c`를 이걸로 바꿔 보세요.

```c
#include <stdio.h>

int main(void) {
    int candy;
    char answer;

    printf("사탕이 몇 개예요? ");
    scanf("%d", &candy);
    printf("하나 더 줄까요? (y/n) ");
    scanf("%c", &answer);

    printf("사탕 %d개, 대답은 [%c]\n", candy, answer);
    return 0;
}
```

▷를 누르고 `12`, <kbd>Enter</kbd>. 이제 `y`를 치려는데…

{% include shot.html src="/assets/img/c-from-scratch/03/play/5-1-skip.webp" w=778 h=516 alt="12만 대답했는데 프로그램이 끝난 화면. 빨간 상자 1은 코드의 '%c', 2는 터미널의 '하나 더 줄까요? (y/n) 사탕 12개, 대답은 ['이고, 닫는 대괄호는 다음 줄에 있다." cap="② 두 번째 질문이 나오자마자 결과까지 나와 버렸어요." %}

끝나 버렸어요. `y`는 치지도 않았는데요! 게다가 대답 칸에서 줄이 바뀌었어요. 누가 대신 대답한 걸까요?

{% include art.html f="c-from-scratch/03-queue" cap="범인은 12 다음에 누른 Enter예요." %}

**Enter도 글자예요.** 키보드로 친 글자들은 줄을 서서 자기 차례를 기다려요. `%d`는 숫자인 1과 2만 데려가고 Enter는 두고 갔어요. 그다음 `%c`는 '아무 글자나 하나'를 찾으니까, 맨 앞에 서 있던 Enter를 데려간 거예요.

고치는 방법은 싱거워요. `%c` 앞에 **빈칸을 하나** 넣어요.

```c
    scanf(" %c", &answer);
```

이 빈칸은 "앞에 서 있는 Enter나 띄어쓰기는 그냥 보내 줘"라는 뜻이에요. 이제 기다려 줘요.

{% include shot.html src="/assets/img/c-from-scratch/03/play/5-2-fixed.webp" w=778 h=516 alt="%c 앞에 빈칸을 넣고 다시 실행한 화면. 빨간 상자 1은 코드의 ' %c', 2는 y라고 대답한 줄, 3은 '사탕 12개, 대답은 [y]'다." cap="① 빈칸 하나를 넣었더니 ② 내 대답을 기다렸다가 ③ y를 받았어요." %}

아까 숫자를 두 번 물어볼 때는 왜 괜찮았을까요? `%d`는 앞에 Enter가 있으면 알아서 보내고 숫자를 기다리거든요. 지금은 `%c`를 쓸 때만 조심하면 돼요.

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 새 파일 `age.c`에, 태어난 해와 올해를 물어보고 나이를 알려 주는 프로그램을 만들어 보세요. 빼기는 `-`예요.
2. '두 번 물어보기'의 질문을 내 이야기로 바꿔서 가족이나 친구에게 시켜 보세요.

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int birth;
    int year;

    printf("몇 년에 태어났어요? ");
    scanf("%d", &birth);
    printf("올해는 몇 년이에요? ");
    scanf("%d", &year);

    printf("올해 생일이 지나면 %d살이에요\n", year - birth);
    return 0;
}
```

```text
몇 년에 태어났어요? 2015
올해는 몇 년이에요? 2026
올해 생일이 지나면 11살이에요
```

</details>

</div>

<details markdown="1" id="c4996">
<summary>Visual Studio에서 C4996 에러가 나요</summary>

이 시리즈처럼 VS Code와 gcc를 쓰면 안 나는 에러예요. Visual Studio에서는 `scanf` 줄에 `C4996`이 뜰 수 있어요. 코드가 틀린 게 아니라 "더 조심스러운 함수를 쓰는 게 어때요?"라는 권유가 에러로 바뀐 거예요. 파일 **맨 윗줄**에 이 한 줄을 넣으면 돼요. `#include`보다 위여야 해요.

```c
#define _CRT_SECURE_NO_WARNINGS
```

{% include pic.html src="/assets/img/c-from-scratch/03/steps/5-2-define.webp" w=936 h=300 t="넣는 자리" alt="Visual Studio 편집기. 빨간 상자 1은 첫 줄의 #define _CRT_SECURE_NO_WARNINGS, 2는 둘째 줄의 #include <stdio.h>다." cap="① 새로 넣은 줄이 ② #include보다 위에 있어야 해요." %}

</details>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- `scanf("%d", &candy);`는 키보드로 친 숫자를 받아 `candy` 상자에 넣어요.
- `&candy`는 'candy 상자가 있는 곳'이에요. `&`를 빼먹으면 프로그램이 꺼질 수 있어요.
- 영어 글자 하나는 `char`에 담고, 읽을 때는 `" %c"`처럼 **앞에 빈칸**을 넣어요. 안 그러면 앞에서 누른 Enter가 대신 대답해요.
- 질문만 나오고 멈춰 있으면 고장이 아니라 내 대답을 기다리는 거예요.

</div>

이제 컴퓨터가 묻고, 듣고, 계산해서 대답해요. 남은 숙제는 하나예요. `y`라고 했을 때와 `n`이라고 했을 때 다르게 움직이는 거요. 그러려면 먼저 컴퓨터가 "맞아요"와 "틀려요"를 알아야 해요. 다음 글에서 계산과 비교부터 시켜 볼게요.
