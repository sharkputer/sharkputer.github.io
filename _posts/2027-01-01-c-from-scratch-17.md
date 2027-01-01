---
title: "C언어 처음부터 17편 — 포인터 배열과 이중 포인터: 메뉴판에 빈칸이 가득해요"
date: 2027-01-01 21:25:00 +0900
categories: [C언어]
tags: [c, 포인터 배열, 이중 포인터, 문자열 배열, argv]
series: c-from-scratch
series_order: 17
scene: "메뉴판에 빈칸이 가득해요"
format: story
audience: 15편과 16편을 읽은 사람. 문자열 여러 개를 배열에 담고 싶거나, 별이 두 개 붙은 코드를 보고 놀라서 찾아온 사람
keywords: [C언어 포인터 배열, 이중 포인터, 문자열 배열, char 별 두 개, argv]
description: 길이가 다른 이름을 여러 개 담을 때 빈칸을 안 남기는 법을 봐요. 별이 두 개 붙은 포인터가 왜 필요한지도 메뉴를 바꾸며 풀어요.
guide: >-
  문자열 여러 개를 포인터 배열로 묶고, 함수에게 포인터를 바꿔 달라고 맡기는 법을 배워요.
  별 두 개(`**`)의 뜻이 궁금해서 왔다면 [여기](#핀을-못-옮기는-점원)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(점원, 핀) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "Pointer declaration"
    url: https://en.cppreference.com/w/c/language/pointer
    note: "포인터를 가리키는 포인터를 만들 수 있고, 주소를 넘기면 원래 상자를 바꿀 수 있다는 근거"
  - title: "Array declaration: Array to pointer conversion"
    url: https://en.cppreference.com/w/c/language/array
    note: "배열을 건네면 첫 칸의 주소가 넘어간다는 근거"
  - title: "Main function"
    url: https://en.cppreference.com/w/c/language/main_function
    note: "main이 받는 argc와 argv의 뜻"
---

간판을 걸었으니 메뉴판을 만들어요. 파는 과자는 사탕, 젤리, 초콜릿 쿠키 세 가지예요. 이름이 세 줄이니까 12편의 극장처럼 줄과 칸이 있는 배열에 담아 볼게요. `menu.c`를 새로 만들어서 실행해 보세요.

{% include pic.html src="/assets/img/c-from-scratch/17/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 menu.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 menu.c로 치고 Enter." %}

```c
#include <stdio.h>

int main(void) {
    char menu[3][20] = {"사탕", "젤리", "초콜릿 쿠키"};

    for (int i = 0; i < 3; i++) {
        printf("%d번 %s\n", i, menu[i]);
    }
    printf("모두 %d칸\n", (int)sizeof(menu));
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/17/play/2-1-grid.webp" w=778 h=510 alt="menu.c를 실행한 VS Code. 빨간 상자 1은 실행 버튼, 2는 코드의 char menu[3][20], 3은 터미널의 모두 60칸이다." cap="① 버튼을 눌렀더니 메뉴는 잘 나와요. ② 스무 칸짜리 줄을 세 개 만들어서 ③ 모두 60칸이에요." %}

`char menu[3][20]`은 스무 칸짜리 줄이 세 개라는 뜻이에요. `menu[0]`이라고 쓰면 0번 줄, 그러니까 `사탕`이 나와요. `char` 한 칸은 1바이트라서, 14편의 `sizeof`로 재면 칸 수가 바로 나와요. 앞에 붙인 `(int)`는 잰 크기를 `%d`로 찍을 수 있게 `int`로 바꿔 줘요.

잘 나오긴 하는데, 60칸을 다 쓰고 있을까요?

{% include art.html f="c-from-scratch/17-grid" cap="모든 줄이 스무 칸이라서, 짧은 이름 뒤는 텅 비어 있어요." %}

한글은 한 글자에 두 칸, 띄어 쓴 자리와 끝 표시는 한 칸씩이에요. 그래서 `사탕`과 `젤리`는 다섯 칸, `초콜릿 쿠키`는 열두 칸이면 돼요. 쓰는 건 22칸인데 60칸을 만들었어요. 스무 칸을 넘는 긴 이름이 들어오면 모든 줄을 또 늘려야 하고요.

## 이름 대신 핀을 모아요

16편에서 큰따옴표로 적은 글자는 벽에 새겨져 있고, 포인터에는 **글자가 있는 곳**만 적으면 된다고 했죠. 그럼 메뉴판에 이름을 다 옮겨 적지 말고, 벽에 새긴 글자를 가리키는 핀(포인터)만 모아 두면 어떨까요? `menu.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    const char *menu[3] = {"사탕", "젤리", "초콜릿 쿠키"};

    for (int i = 0; i < 3; i++) {
        printf("%d번 %s\n", i, menu[i]);
    }
    printf("핀 세 개는 %d바이트\n", (int)sizeof(menu));
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/17/play/3-1-pins.webp" w=778 h=510 alt="포인터 배열로 바꾼 메뉴판을 실행한 화면. 빨간 상자 1은 코드의 const char *menu[3], 2는 터미널의 핀 세 개는 24바이트다." cap="① 핀 세 개를 모았더니 ② 메뉴판이 24바이트로 줄었어요." %}

메뉴는 똑같이 나왔어요. `const char *menu[3]`은 **`const char *`가 세 개** 있는 배열이에요. 포인터를 모아 뒀으니 **포인터 배열**이라고 해요.

{% include art.html f="c-from-scratch/17-pins" cap="메뉴판에는 핀만 꽂혀 있고, 이름은 벽에 제 길이만큼만 있어요." %}

주소 하나는 8바이트라서 핀 세 개는 24바이트예요. 벽에 새긴 이름 22바이트를 더해도 46바이트예요. 앞의 메뉴판은 60칸, 그러니까 60바이트였으니 더 적어요. 이름이 아무리 길어져도 핀의 크기는 그대로고요.

### 순서도 쉽게 바꿔요

초콜릿 쿠키가 잘 팔려서 맨 앞에 두고 싶어요. 이름을 한 글자씩 옮길 필요 없이, 0번 핀과 2번 핀이 가리키는 곳만 서로 바꾸면 돼요. 8편에서 배운 `temp`를 써요. `menu.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    const char *menu[3] = {"사탕", "젤리", "초콜릿 쿠키"};
    const char *temp = menu[0];

    menu[0] = menu[2];
    menu[2] = temp;
    for (int i = 0; i < 3; i++) {
        printf("%d번 %s\n", i, menu[i]);
    }
    return 0;
}
```

```text
0번 초콜릿 쿠키
1번 젤리
2번 사탕
```

{% include art.html f="c-from-scratch/17-front" cap="이름은 제자리에 있고, 핀이 가리키는 곳만 바뀌었어요." %}

`const`가 붙었는데 바꿔도 되냐고요? 16편에서 본 것처럼 `const`는 벽에 새긴 글자를 못 고치게 막을 뿐이에요. 핀이 다른 글자를 가리키게 하는 건 괜찮아요.

## 핀을 못 옮기는 점원 {#핀을-못-옮기는-점원}

이번에는 '오늘의 과자'를 가리키는 핀 `today`를 만들었어요. 처음에는 사탕을 가리켜요. 이걸 젤리로 바꾸는 일을 점원 `change`에게 맡겨 볼게요. `menu.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

void change(const char *pin) {
    pin = "젤리";
}

int main(void) {
    const char *today = "사탕";

    change(today);
    printf("오늘의 과자는 %s\n", today);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/17/play/4-1-same.webp" w=778 h=550 alt="점원에게 핀을 그냥 건넨 코드를 실행한 화면. 빨간 상자 1은 코드의 pin = &quot;젤리&quot;;, 2는 터미널의 오늘의 과자는 사탕이다." cap="① 젤리로 바꾸라고 했는데 ② 오늘의 과자는 아직 사탕이에요." %}

포인터를 건넸는데도 안 바뀌었어요. 어디서 본 일이죠? 8편의 `swap`이에요. 함수에 건넨 값은 늘 베껴서 넘어가요. 이번에 베껴 간 값은 `today`에 적힌 **사탕의 주소**예요. 점원은 자기가 베껴 간 핀을 젤리로 옮겼을 뿐, 우리 `today`는 건드리지 못했어요.

문제 탭에도 실마리가 있어요. `pin`에 넣기만 하고 쓰지는 않았다는 경고예요. 점원 혼자 핀을 옮겨 놓고 끝났으니 맞는 말이죠.

```text
parameter 'pin' set but not used
```

고치는 법도 15편과 같아요. 바꾸고 싶은 상자의 **주소**를 건네면 돼요. 바꾸고 싶은 건 `today`니까 `&today`를 건네요. `menu.c`를 이렇게 고쳐서 실행해 보세요.

```c
#include <stdio.h>

void change(const char **pin) {
    *pin = "젤리";
}

int main(void) {
    const char *today = "사탕";

    change(&today);
    printf("오늘의 과자는 %s\n", today);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/17/play/4-2-change.webp" w=778 h=550 alt="핀의 주소를 건넨 코드를 실행한 화면. 빨간 상자 1은 코드의 change(&today), 2는 *pin = &quot;젤리&quot;;, 3은 터미널의 오늘의 과자는 젤리다." cap="① 핀이 있는 곳을 건네고 ② 거기로 찾아가서 바꿨더니 ③ 젤리가 됐어요." %}

별이 두 개나 붙어서 어려워 보이지만, 하나씩 떼어 보면 별것 아니에요. `today`는 `const char *`예요. **`const char *`가 있는 곳을 담는 상자**니까, 거기에 별을 하나 더 붙여서 `const char **`가 돼요. 이렇게 포인터를 가리키는 포인터를 **이중 포인터**라고 해요.

{% include art.html f="c-from-scratch/17-double" cap="① 핀이 있는 곳을 적어 주면 ② 그 핀을 찾아가서 ③ 젤리로 옮겨 꽂아요." %}

1. `change(&today)` — 주문서에 `today` 핀이 있는 곳을 적어요.
2. `*pin` — 적힌 곳으로 찾아가면 `today` 핀이 나와요.
3. `*pin = "젤리";` — 그 핀이 젤리를 가리키게 해요.

헷갈릴 때는 별을 하나씩 따라가 보세요.

| 이렇게 쓰면 | 이런 뜻이에요 | 처음에 들어 있는 것 |
|---|---|---|
| `pin` | 핀이 있는 곳 | `today`의 주소 |
| `*pin` | 찾아가면 나오는 핀 | `사탕` 글자의 주소 |
| `**pin` | 그 핀까지 따라가면 나오는 칸 | `사탕`의 첫 칸에 든 값(`사`의 앞쪽 절반) |

별이 세 개, 네 개인 것도 만들 수는 있지만 쓸 일이 거의 없어요. "**포인터를 바꿔 달라고 맡길 때** 별이 하나 더 붙는다"부터 기억해 두세요.

<details markdown="1">
<summary>더 알아보기: main의 괄호에 적힌 argv</summary>

다른 사람이 쓴 C 코드에서 `main(void)` 대신 이런 모습을 볼 때가 있어요.

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    for (int i = 0; i < argc; i++) {
        printf("%d번 %s\n", i, argv[i]);
    }
    return 0;
}
```

터미널에서 프로그램을 켤 때 이름 뒤에 덧붙인 말을 받는 방법이에요. `argv`로 오늘 배운 포인터 배열이 넘어오고, `argc`는 몇 개인지 알려 줘요. 아무것도 덧붙이지 않으면 0번에 프로그램 이름만 하나 들어 있어요. 켜는 방법에 따라 이름 앞에 폴더 위치까지 붙어 나오기도 해요. 우리는 버튼으로 실행하니까 쓸 일이 없지만, 만나도 놀라지 마세요.

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 메뉴판을 통째로 찍어 주는 함수 `show`를 만들어 보세요. `show(menu, 3)`이라고 부르면 0번부터 2번까지 나와요. 배열을 건네면 첫 칸의 주소가 넘어간다는 걸 떠올려 보세요. 첫 칸에는 핀이 들어 있어요.
2. "몇 번 드릴까요?"라고 묻고 번호에 맞는 과자를 찍어 보세요. 2라고 하면 `초콜릿 쿠키 나왔습니다`, 7이라고 하면 `없는 번호예요`가 나와야 해요.

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

void show(const char **menu, int count) {
    for (int i = 0; i < count; i++) {
        printf("%d번 %s\n", i, menu[i]);
    }
}

int main(void) {
    const char *menu[3] = {"사탕", "젤리", "초콜릿 쿠키"};

    show(menu, 3);
    return 0;
}
```

```text
0번 사탕
1번 젤리
2번 초콜릿 쿠키
```

첫 칸에 핀이 들어 있으니, 첫 칸의 주소는 핀이 있는 곳이에요. 그래서 `const char **`로 받아요. 14편에서 `int` 배열을 `int *`로 받은 것과 같은 규칙이에요. `const char *menu[]`라고 적어도 똑같이 움직여요.

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    const char *menu[3] = {"사탕", "젤리", "초콜릿 쿠키"};
    int pick;

    printf("몇 번 드릴까요? ");
    scanf("%d", &pick);
    if (pick >= 0 && pick < 3) {
        printf("%s 나왔습니다\n", menu[pick]);
    } else {
        printf("없는 번호예요\n");
    }
    return 0;
}
```

```text
몇 번 드릴까요? 7
없는 번호예요
```

`if`로 거르지 않고 `menu[7]`을 찍으면 위험해요. 거기 든 아무 숫자를 핀인 줄 알고 따라가니까요. 제 컴퓨터에서는 이상한 글자가 나오거나 프로그램이 꺼졌어요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- `const char *menu[3]`은 글자를 가리키는 포인터가 세 개 든 배열이에요. 길이가 다른 문자열을 담기 좋아요.
- 순서를 바꿀 때는 글자를 옮기지 않고 포인터만 서로 바꿔요.
- 함수가 내 포인터를 바꾸게 하려면 포인터의 주소를 건네요. 받는 쪽은 `const char **pin`이에요.
- `*pin`은 찾아가면 나오는 포인터, `**pin`은 거기서 한 번 더 따라간 칸이에요.

</div>

간판도 메뉴판도 다 됐으니 가게 문을 열어요. 손님마다 사탕을 몇 개 샀는지 배열에 적으려고 하는데, 문제가 하나 있어요. 오늘 손님이 몇 명 올지 아무도 몰라요.
