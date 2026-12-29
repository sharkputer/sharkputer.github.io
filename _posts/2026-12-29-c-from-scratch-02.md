---
title: "C언어 처음부터 2편 — 변수: 사탕 7개를 둘이 나누면"
date: 2026-12-29 16:30:00 +0900
categories: [C언어]
tags: [c, 변수, 자료형, printf, vscode]
series: c-from-scratch
series_order: 2
scene: "사탕 7개를 둘이 나눴는데 3개씩이래요"
format: story
audience: 1편에서 버튼으로 "안녕!"을 띄워 본 사람. 프로그래밍이 처음이어도 돼요
keywords: [C언어 변수, C언어 int double, C언어 나누기, printf %d, VS Code 디버깅]
description: 사탕 7개를 친구와 반씩 나누면 3개 반인데, 컴퓨터는 3개씩이래요. 왜 그런 답을 하는지 따라가 봐요.
guide: >-
  이야기를 따라 읽으면서 코드를 넣고 버튼을 눌러 보면 돼요. 중간에 결과를 먼저 맞혀 보는 문제도 있어요.
  복습하러 왔다면 맨 끝의 [오늘 배운 것](#오늘-배운-것)만 보세요.
history:
  - version: "1"
    date: 2026-12-29
    note: 처음 공개
    env: Windows 11 · VS Code 1.151.0 · C/C++ 확장 1.35.6 · MSYS2 gcc 16.2.0
made:
  tool: Claude Code 2.1.354(VS Code 확장)·2.1.358(Hide), Antigravity 1.6.4·1.6.5(검토, 그림)
  ai:
    - model: opus-5.6-xhigh
      did: 글 쓰기, 비유 그림 구성하기(종이, 말풍선, 화살표, 배치), VS Code에서 버튼으로 실행해 화면 찍기
    - model: gemini-image
      did: 비유 그림에 나오는 캐릭터와 물건(번역가 gcc, 사람, 컴퓨터, 상자, 사탕 등) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 버튼으로 실행하기, 원리를 그림으로 보여 주기, 처음 배우는 사람이 흥미를 잃지 않게 쓰기라는 방향을 정하고, 번역가 캐릭터와 그림체를 골랐어요.
---

사탕이 7개 있어요. 친구랑 둘이 똑같이 나누면 한 사람에 몇 개씩일까요?

우리는 3개 반이라고 해요. 그런데 C로 컴퓨터에게 물어보면 이렇게 대답해요.

{% include art.html f="c-from-scratch/02-share" cap="컴퓨터가 계산을 틀린 걸까요?" %}

틀린 게 아니에요. 컴퓨터가 숫자를 어떤 상자에 담았는지 알고 나면 '아, 그래서 3개라고 했구나' 하게 돼요. 이 글 끝에서는 컴퓨터한테서 3개 반이라는 답도 받아 낼 거예요.

## 사탕을 상자에 담기

컴퓨터에게 "사탕은 7개야"라고 기억시키려면 담아 둘 곳이 있어야 해요. C에서는 이걸 **변수**라고 불러요. 이름표를 붙인 상자라고 생각하면 돼요. 상자는 한 줄이면 만들어져요.

{% include art.html f="c-from-scratch/02-box" cap="'candy라는 이름표를 붙인 int 상자를 만들고, 7을 넣어라'예요. int가 어떤 상자인지는 조금 뒤에 알게 돼요." %}

진짜로 만들어 볼게요. 1편에서 쓰던 `c-lecture` 폴더를 VS Code로 열고, `candy.c`라는 새 파일을 만드세요.

{% include pic.html src="/assets/img/c-from-scratch/02/play/2-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 candy.c라고 친 모습이다." cap="① 왼쪽 목록에 마우스를 올리면 나오는 새 파일 아이콘 → ② 이름을 candy.c로 치고 Enter." %}

아래 코드를 복사해 넣고, 오른쪽 위 ▷ 버튼을 눌러요.

```c
#include <stdio.h>

int main(void) {
    int candy = 7;

    printf("사탕은 %d개예요\n", candy);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/02/play/2-2-seven.webp" w=778 h=410 alt="candy.c를 실행한 VS Code. 빨간 상자 1은 오른쪽 위 실행 버튼, 2는 아래 터미널에 나온 '사탕은 7개예요'다." cap="① 버튼을 누르면 ② 상자에 넣은 7이 문장에 들어가서 나와요." %}

그런데 코드에는 '7개예요'가 아니라 `%d개예요`라고 썼잖아요. `%d`는 문장에 뚫어 둔 **빈칸**이에요. 프로그램이 실행될 때 상자에서 숫자를 꺼내 이 빈칸에 채워 넣어요.

{% include art.html f="c-from-scratch/02-blank" cap="뒤에 적은 candy가 '이 상자에서 꺼내 와'라는 뜻이에요." %}

<div class="try" markdown="1">

### 내 이야기로 바꿔 보기

`candy`를 `age`로, 7을 내 나이로, 문장은 `나는 %d살이에요`로 바꿔 보세요. 이름표가 두 곳에 적혀 있으니 **둘 다** 바꿔야 해요. 한쪽만 바꾸면 컴퓨터가 그 이름표를 못 찾아서 에러가 나요.

</div>

## 상자에 다른 걸 넣으면

사탕을 새로 받아서 10개가 됐어요. 이미 만든 상자에는 이렇게 넣어요.

```c
candy = 10;
```

수학에서 `=`는 '같다'였죠. C에서는 뜻이 달라요. **오른쪽에 있는 걸 왼쪽 상자에 넣어라**, 이 말이에요.

{% include art.html f="c-from-scratch/02-put" cap="상자는 한 번에 하나만 기억해요. 10을 넣는 순간 7은 사라져요." %}

그래서 C에는 이런 줄도 있어요.

```c
candy = candy + 1;
```

수학 시간이었다면 틀렸다고 했을 거예요. 어떤 수도 자기보다 1 큰 수와 같을 수는 없으니까요. '넣어라'로 읽으면 말이 돼요. 상자에 든 것에 1을 더해서, 그걸 다시 상자에 넣는 거예요. 사탕을 하나 더 받은 셈이죠.

`candy.c`를 이렇게 바꿔 보세요. 버튼을 누르기 전에, 몇 개라고 나올지 먼저 맞혀 보는 거예요.

```c
#include <stdio.h>

int main(void) {
    int candy = 7;

    candy = 10;
    candy = candy + 1;

    printf("사탕은 %d개예요\n", candy);
    return 0;
}
```

<details markdown="1">
<summary>몇 개일까요? 맞혀 봤으면 눌러서 확인</summary>

{% include shot.html src="/assets/img/c-from-scratch/02/play/3-1-eleven.webp" w=778 h=410 alt="바꾼 candy.c를 실행한 화면. 빨간 상자 1은 candy = 10; 줄, 2는 candy = candy + 1; 줄, 3은 터미널에 나온 '사탕은 11개예요'다." cap="11개예요. ① 7이 있던 상자에 10을 넣고 ② 거기에 1을 더했으니까요." %}

</details>

## 상자 속을 진짜로 들여다보기

눈에 안 보이는 상자 이야기만 하니 조금 답답하죠? VS Code에는 프로그램을 잠깐 세워 놓고 상자 속을 보는 기능이 있어요. 이걸 **디버깅**이라고 해요. 방금 그 코드로 해 볼게요.

1. 6번 줄 `candy = 10;`의 **줄 번호 바로 왼쪽**을 눌러요. 빨간 점이 생겨요. '여기서 잠깐 멈춰'라는 표시예요.

   {% include pic.html src="/assets/img/c-from-scratch/02/play/3-2-dot.webp" w=640 h=250 t="빨간 점 찍는 자리" alt="candy.c 편집 화면. 6번 줄 번호 왼쪽에 생긴 빨간 점이 빨간 상자로 표시돼 있다." cap="줄 번호 6의 왼쪽 빈 곳이에요. 다시 누르면 점이 없어져요." %}

2. 이번에는 ▷ 말고 키보드 맨 윗줄의 <kbd>F5</kbd>를 눌러요. 노트북에서 화면 밝기 같은 게 바뀌면 <kbd>Fn</kbd>을 누른 채로 <kbd>F5</kbd>를 눌러요. 빨간 점에서 멈추고, 왼쪽에 상자 속이 나와요. `candy`가 안 보이면 **Locals** 글자를 눌러 펼치세요.

{% include shot.html src="/assets/img/c-from-scratch/02/play/3-3-look1.webp" w=800 h=262 alt="프로그램이 6번 줄에서 멈춘 VS Code. 빨간 상자 1은 왼쪽 변수 칸의 candy = 7, 2는 위쪽 도구 줄의 단위 실행 버튼이다. 6번 줄 candy = 10;에 노란 띠가 있다." cap="① 상자 속은 아직 7이에요. 노란 줄은 '이제 할 차례'인 줄이라서, 10은 아직 안 들어갔어요." %}

{:start="3"}
3. <kbd>F10</kbd>을 누르면(그림의 ②번 버튼과 같아요) 딱 한 줄만 실행해요. 두 번 눌러 보면서 `candy`를 지켜보세요.

{% include shot.html src="/assets/img/c-from-scratch/02/play/3-4-watch.webp" w=712 h=94 alt="F10을 누를 때마다 변수 칸의 candy가 7에서 10으로, 10에서 11로 바뀌는 실제 화면 세 조각." cap="F10을 누를 때마다 7 → 10 → 11. 상자는 하나인데 속만 바뀌어요." %}

다 봤으면 <kbd>F5</kbd>를 한 번 더 눌러 끝까지 보내고, 빨간 점도 눌러서 지워요. 아래쪽 터미널에 긴 글자가 찍히는데, 디버깅 도구가 켜지면서 남긴 말이라 신경 쓰지 않아도 돼요.

앞으로 "왜 이런 답이 나오지?" 싶을 때마다 이렇게 세워 놓고 상자를 열어 보면 돼요.

## 이제 둘이 나눠 볼까요

처음 이야기로 돌아가요. C에서 나누기는 `/`로 써요. 사람 수도 상자에 담아서 나눠 볼게요.

```c
#include <stdio.h>

int main(void) {
    int candy = 7;
    int people = 2;

    printf("한 사람에 %d개\n", candy / people);
    printf("남은 건 %d개\n", candy % people);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/02/play/4-1-share.webp" w=778 h=428 alt="사탕을 나누는 코드를 실행한 화면. 빨간 상자 1은 터미널의 '한 사람에 3개', 2는 '남은 건 1개'다." cap="정말로 3개씩이래요. 대신 1개가 남았다고 하네요." %}

비밀은 `int`에 있었어요. **`int`는 통째로 된 것만 담는 상자**예요. 그리고 `int`끼리 나누면 답도 통째로만 나와요. 사탕을 쪼개지 않으니까 한 사람에 3개씩 주고, 못 나눈 1개는 그대로 남겨요. 그 남은 개수를 알려 주는 게 `%`예요.

{% include art.html f="c-from-scratch/02-whole" cap="몫은 /, 나머지는 %. 따옴표 안의 빈칸 %d와는 모양만 비슷한 다른 기호예요." %}

그러니까 컴퓨터는 '사탕을 쪼개지 않고 나누면?'에 맞게 답한 거예요. 이런 나누기가 필요할 때도 많아요. 달걀 45개를 12개씩 담으면 `45 / 12`로 3판, `45 % 12`로 9개가 남는다는 걸 바로 알 수 있죠.

## 3개 반을 받아 내려면

반쪽도 담을 수 있는 상자를 쓰면 돼요. 그 상자의 이름이 `double`이에요.

{% include art.html f="c-from-scratch/02-double" cap="같은 7 나누기 2인데, 어떤 상자를 쓰느냐에 따라 답이 달라져요." %}

세 군데를 고쳐요. `int candy`를 `double candy`로 바꾸고, 빈칸 `%d`를 `%.1f`로 바꾸고, '남은 건' 줄은 지워요. `%.1f`는 소수점 아래 한 자리까지 보여 주는 빈칸이에요. 나머지를 구하는 `%`는 `int`끼리만 쓸 수 있어서, 그 줄을 두면 에러가 나요.

`people`은 `int` 그대로 둬도 돼요. 둘 중 하나만 `double`이어도 반쪽까지 나눠 주거든요.

```c
#include <stdio.h>

int main(void) {
    double candy = 7;
    int people = 2;

    printf("한 사람에 %.1f개\n", candy / people);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/02/play/5-2-half.webp" w=778 h=410 alt="double로 바꾼 코드를 실행한 화면. 빨간 상자 1은 코드의 double, 2는 %.1f, 3은 터미널에 나온 '한 사람에 3.5개'다." cap="① 상자를 바꾸고 ② 빈칸을 바꿨더니 ③ 3.5개. 드디어 우리랑 답이 같아요." %}

<details markdown="1">
<summary>상자만 바꾸고 빈칸은 <code>%d</code>로 두면 어떻게 될까요?</summary>

{% include shot.html src="/assets/img/c-from-scratch/02/play/5-1-zero.webp" w=778 h=410 alt="double로 바꾸고 빈칸은 %d로 둔 코드를 실행한 화면. 빨간 상자 1은 코드의 %d, 2는 터미널에 나온 '한 사람에 0개'다." cap="사탕이 7개나 있는데 0개래요." %}

통째로 된 숫자가 들어갈 빈칸에 반쪽짜리 숫자를 억지로 넣은 거예요. 멈추지도 않고 엉뚱한 숫자를 보여 줘서 더 헷갈려요. 위 화면에서는 0이 나왔는데, 다른 숫자가 나올 수도 있어요. 숫자가 이상하면 **상자와 빈칸이 짝이 맞는지**부터 보세요.

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 피자 8조각을 셋이 나눠 먹어요. 한 사람에 몇 조각이고, 몇 조각이 남을까요?
2. 초콜릿 10개를 넷이 **남김없이** 나누면 한 사람에 몇 개일까요?
3. 요즘 나누거나 세고 있는 게 있나요? 상자 이름을 직접 지어서 물어보세요. 이름은 영어, 숫자, `_`로 짓고, 띄어쓰기는 안 돼요. 숫자로 시작할 수도 없어요.

<details markdown="1">
<summary>1번과 2번 답 보기</summary>

`int main(void) {`와 `return 0;` 사이에 들어갈 줄만 적었어요.

1번은 통째로 나누니 `int`예요. 한 사람에 2조각, 남은 건 2조각이 나와요.

```c
int pizza = 8;
int people = 3;

printf("한 사람에 %d조각\n", pizza / people);
printf("남은 건 %d조각\n", pizza % people);
```

2번은 남김없이 나누니 `double`이에요. 2.5개가 나와요.

```c
double choco = 10;
int people = 4;

printf("한 사람에 %.1f개\n", choco / people);
```

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- **변수**는 이름표 붙은 상자예요. `int candy = 7;`
- `=`는 '같다'가 아니라 **'넣어라'**예요. 새로 넣으면 있던 건 사라져요.
- `int`는 통째로만, `double`은 반쪽까지 담아요. 빈칸은 `int`가 `%d`, `double`이 `%.1f`(소수점 아래 한 자리)예요.
- `int`끼리 나누면 답도 통째로만 나와요. 몫은 `/`, 나머지는 `%`예요.
- 빨간 점을 찍고 F5를 누르면 상자 속이 보이고, F10을 누르면 한 줄씩 가요.

</div>

사탕 개수를 바꾸려고 매번 코드를 고치는 건 좀 귀찮았죠? 다음 글에서는 컴퓨터가 먼저 "사탕이 몇 개예요?" 하고 물어보게 만들어 볼게요.
