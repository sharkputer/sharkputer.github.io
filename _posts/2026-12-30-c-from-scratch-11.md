---
title: "C언어 처음부터 11편 — 문자열: 이름 뒤에 사탕이 붙었어요"
date: 2026-12-30 14:05:00 +0900
categories: [C언어]
tags: [c, 문자열, char 배열, 널 문자, scanf]
series: c-from-scratch
series_order: 11
scene: "이름 뒤에 사탕이 붙어 나와요"
format: story
audience: 10편에서 배열을 만들어 본 사람. 문자열을 찍으면 뒤에 이상한 글자가 붙거나, scanf로 이름을 받을 때 막혀서 찾아온 사람
keywords: [C언어 문자열, char 배열, 널 문자, 문자열 입력 scanf, 문자열 뒤에 이상한 글자]
description: 이름표에 Jiu라고 적었는데 Jiucandy가 나와요. 글자가 어디서 끝나는지 알려 주는 표시를 배우고, 이름을 물어봐요.
guide: >-
  글자를 여러 개 담는 법과, 글자의 끝을 알려 주는 표시를 배워요.
  긴 이름을 넣었더니 다른 값이 바뀌어서 왔다면 [여기](#긴-이름)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
history:
  - version: "1"
    date: 2026-12-30
    note: 처음 공개
    env: Windows 11 · VS Code 1.151.0 · C/C++ 확장 1.35.6 · MSYS2 gcc 16.2.0(Rev7)
made:
  tool: Claude Code 2.1.358(Hide), Antigravity 1.6.5(검토, 그림)
  ai:
    - model: opus-5.6-xhigh
      did: 글 쓰기, 비유 그림 구성하기(종이, 말풍선, 화살표, 번호, 배치), VS Code에서 버튼으로 실행해 화면 찍기
    - model: gemini-image
      did: 비유 그림에 나오는 캐릭터와 물건(사람, 컴퓨터) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "String literals"
    url: https://en.cppreference.com/w/c/language/string_literal
    note: "큰따옴표로 적은 글자 뒤에는 끝 표시가 저절로 붙는다는 근거"
  - title: "printf"
    url: https://en.cppreference.com/w/c/io/fprintf
    note: "%s는 끝 표시를 만날 때까지 찍는다는 근거"
  - title: "scanf"
    url: https://en.cppreference.com/w/c/io/fscanf
    note: "%s는 띄어쓰기 앞까지 받고, 받은 뒤에 끝 표시를 붙인다는 근거. 숫자로 받을 칸 수를 정하는 법"
  - title: "strlen"
    url: https://en.cppreference.com/w/c/string/byte/strlen
    note: "끝 표시 앞까지만 센다는 근거"
---

사탕 가게에서 손님 이름표를 만들어요. 글자 하나를 담는 상자는 3편에서 쓴 `char`예요. 이름은 글자가 여러 개니까, 10편에서 배운 대로 `char` 칸을 이어 붙이면 되겠죠? 손님 이름은 `Jiu`, 세 글자니까 세 칸이에요. 가게 이름 `shop`은 큰따옴표로 적고, 손님 이름 `name`은 한 칸에 한 글자씩 넣을게요. `name.c`를 새로 만들어 보세요.

{% include pic.html src="/assets/img/c-from-scratch/11/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 name.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 name.c로 치고 Enter." %}

```c
#include <stdio.h>

int main(void) {
    char shop[] = "candy";
    char name[3] = {'J', 'i', 'u'};

    printf("가게: %s\n", shop);
    printf("이름: %s\n", name);
    return 0;
}
```

`%s`는 이어진 글자들을 통째로 찍는 빈칸이에요. 가게 이름과 손님 이름이 한 줄씩 나올 거예요.

{% include shot.html src="/assets/img/c-from-scratch/11/play/2-1-noend.webp" w=778 h=428 alt="name.c를 실행한 VS Code. 빨간 상자 1은 실행 버튼, 2는 코드의 중괄호에 든 글자 J, i, u, 3은 터미널의 이름: Jiucandy다." cap="① 버튼을 눌렀더니, ② Jiu만 넣은 이름표에서 ③ Jiucandy가 나왔어요." %}

이름 뒤에 가게 이름이 붙었어요. 여러분 화면에서는 `Jiu` 뒤에 다른 글자가 붙거나, 우연히 멀쩡하게 나올 수도 있어요.

## 어디서 멈출지 몰라요

`%s`는 첫 칸부터 한 칸씩 찍어 나가요. 그런데 칸이 몇 개인지는 몰라요. 글자가 끝난 자리에 **끝 표시**가 있어야 거기서 멈춰요.

{% include art.html f="c-from-scratch/11-noend" cap="① name에 끝 표시가 없어서 ② 옆 상자까지 읽고 ③ 거기서야 멈췄어요." %}

1. `name`의 세 칸을 찍어요. 끝 표시가 없으니 계속 가요.
2. 바로 옆에 마침 `shop`이 있어서, `candy`까지 찍어요.
3. `shop` 끝에 있는 끝 표시 `\0`을 만나고 나서야 멈춰요.

`shop`에는 왜 끝 표시가 있을까요? `"candy"`처럼 **큰따옴표로 적으면 C가 끝에 `\0`을 붙여 줘요.** `name`은 글자를 하나씩 넣었으니까, 끝 표시도 우리가 넣었어야 해요.

## 한 칸을 더 만들어요

`name`을 만드는 줄을 이렇게 바꾸고 실행해 보세요. 칸은 넷이 되고, 마지막 칸에 `'\0'`이 들어가요.

```c
    char name[4] = {'J', 'i', 'u', '\0'};
```

```text
가게: candy
이름: Jiu
```

{% include art.html f="c-from-scratch/11-end" cap="0번부터 읽다가 3번 칸에서 끝 표시를 보고 멈춰요." %}

`\0`은 `\n`처럼 두 글자로 적지만 한 칸만 차지하고, 화면에는 나오지 않아요. 책에서는 **널 문자**라고도 불러요. 이렇게 끝 표시가 붙은 글자들을 **문자열**이라고 해요.

매번 하나씩 적기는 귀찮죠. 큰따옴표를 쓰고 대괄호를 비워 두면, C가 끝 표시까지 세어서 칸을 만들어 줘요. 아래 줄도 똑같이 네 칸이에요.

```c
    char name[] = "Jiu";
```

### 한글은 한 글자에 두 칸

3편에서 한글은 한 글자도 `char` 한 칸보다 크다고 했죠? 얼마나 큰지 세어 볼게요. `strlen`은 끝 표시 앞까지 몇 칸인지 세어 주는 함수예요. 이 함수를 쓰려면 맨 위에 `#include <string.h>`도 적어요. `name.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    int en = strlen("Jiu");
    int ko = strlen("지우");

    printf("Jiu는 %d칸\n", en);
    printf("지우는 %d칸\n", ko);
    return 0;
}
```

```text
Jiu는 3칸
지우는 4칸
```

{% include art.html f="c-from-scratch/11-korean" cap="영어는 한 글자에 한 칸, 한글은 두 칸이에요. 거기에 끝 표시 한 칸을 더해요." %}

1편에서 받은 연습 폴더는 한글 한 글자를 두 칸에 담도록 맞춰져 있어요. 다른 설정에서는 세 칸일 수도 있어서, 칸은 늘 넉넉하게 잡는 게 좋아요.

## 이름을 물어봐요

손님에게 직접 물어봐요. 이름이 얼마나 길지 모르니까 스무 칸을 준비할게요. `name.c`를 이걸로 바꾸고 실행해 보세요. 한글로 대답해도 돼요.

```c
#include <stdio.h>

int main(void) {
    char name[20];

    printf("이름이 뭐예요? ");
    scanf("%19s", name);
    printf("%s님, 어서 오세요!\n", name);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/11/play/4-1-ask.webp" w=778 h=388 alt="이름을 물어보는 코드를 실행한 화면. 빨간 상자 1은 %19s가 들어 있는 scanf, 2는 터미널에서 이름이 뭐예요에 지우라고 답한 줄, 3은 지우님, 어서 오세요!다." cap="① 열아홉 칸까지만 받기로 하고, ② 지우라고 대답했더니 ③ 이름을 불러 줘요." %}

- `%19s`의 19는 **많아야 열아홉 칸까지만** 받으라는 말이에요. 스무 칸 중 한 칸은 끝 표시 자리로 남겨 둬요. 끝 표시는 `scanf`가 붙여 줘요.
- `%s`는 띄어쓰기 앞까지만 받아요. `김 지우`라고 치면 `김`만 들어가요.
- `name` 앞에 **`&`가 없어요.** 지금까지는 꼭 붙였는데, 배열은 이름만 적어도 상자가 어디 있는지 알려 주거든요. 왜 그런지는 나중에 '포인터'라는 걸 배울 때 풀어 볼게요. 지금은 "`%s`로 받을 때는 `&` 없이"만 기억하세요.

## 네 칸에 Minjun을 넣으면 {#긴-이름}

`19` 같은 숫자를 안 적으면 어떻게 될까요? 이번 이름표는 네 칸이고, 손님에게 줄 사탕 7개도 옆에 있어요. 이걸로 바꾸고 실행한 다음, 여섯 글자 이름 `Minjun`으로 대답해 보세요.

```c
#include <stdio.h>

int main(void) {
    int candy = 7;
    char name[4];

    printf("이름이 뭐예요? ");
    scanf("%s", name);
    printf("%s님, 사탕 %d개 받으세요\n", name, candy);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/11/play/5-1-long.webp" w=778 h=448 alt="네 칸 이름표에 긴 이름을 넣은 화면. 빨간 상자 1은 코드의 name[4], 2는 터미널에서 Minjun이라고 답한 줄, 3은 Minjun님, 사탕 28277개 받으세요다." cap="① 네 칸짜리 이름표에 ② 여섯 글자를 넣었더니 ③ 사탕이 28277개가 됐어요." %}

사탕 7개가 28277개로 늘었어요. 10편의 `candy[7]`과 같은 일이에요.

{% include art.html f="c-from-scratch/11-long" cap="① 네 칸을 다 채우고도 글자가 남아서, ② 옆의 사탕 상자를 덮어썼어요." %}

1. `scanf`는 `name`이 네 칸인 줄 몰라요. `Minjun` 여섯 글자에 끝 표시까지, 일곱 칸을 차례로 채워요.
2. 네 칸에 다 못 들어간 `u`, `n`, `\0`이 옆에 있던 `candy` 상자에 들어가요. 컴퓨터는 글자도 숫자로 적어 두기 때문에, `candy`를 읽으면 엉뚱한 숫자가 나와요.

이것도 여러분 화면에서는 다른 숫자가 나오거나 프로그램이 꺼질 수 있어요. 그래서 이름을 받을 때는 **칸을 넉넉하게 만들고, `%` 뒤에 칸 개수보다 하나 작은 숫자를** 적어요. 스무 칸이면 `%19s`예요.

<details markdown="1">
<summary>더 알아보기: 두 이름이 같은지 보려면</summary>

숫자는 `==`로 비교했죠. 문자열은 `==`를 써도 글자가 같은지 비교해 주지 않아요. 대신 `string.h`에 있는 `strcmp`를 써요. 두 문자열이 **같으면 0**을 돌려줘요. 0이 '아니다'가 아니라 '같다'라서 헷갈리기 쉬워요.

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char name[20];

    printf("이름이 뭐예요? ");
    scanf("%19s", name);
    if (strcmp(name, "Jiu") == 0) {
        printf("단골손님이네요!\n");
    } else {
        printf("처음 뵙겠습니다\n");
    }
    return 0;
}
```

```text
이름이 뭐예요? Jiu
단골손님이네요!
```

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 영어 이름을 물어보고 거꾸로 찍어 보세요. `Jiu`는 `uiJ`가 돼요. `strlen`으로 길이를 알면 마지막 글자의 번호도 알 수 있어요. 문자열도 배열이라 `name[0]`, `name[1]`처럼 한 글자씩 꺼낼 수 있고, 글자 하나를 찍을 때는 `%c`를 써요.
2. `banana`에 `a`가 몇 개 있는지 세어 보세요. 이번에는 `strlen` 없이, 끝 표시를 만날 때까지 돌아 보세요.

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char name[20];

    printf("영어 이름? ");
    scanf("%19s", name);

    int len = strlen(name);

    for (int i = len - 1; i >= 0; i--) {
        printf("%c", name[i]);
    }
    printf("\n");
    return 0;
}
```

```text
영어 이름? Jiu
uiJ
```

세 글자면 번호는 0, 1, 2예요. 그래서 `len - 1`에서 시작해요. 한글 이름은 한 글자가 두 칸이라, 한 칸씩 뒤집으면 글자가 깨져요.

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    char word[] = "banana";
    int count = 0;

    for (int i = 0; word[i] != '\0'; i++) {
        if (word[i] == 'a') {
            count++;
        }
    }
    printf("a는 %d개\n", count);
    return 0;
}
```

```text
a는 3개
```

`word[i] != '\0'`은 끝 표시가 아닌 동안 계속 돌라는 뜻이에요. 몇 글자인지 몰라도 끝에서 멈춰요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 문자열은 `char` 칸을 이어 붙이고, 끝에 끝 표시 `\0`을 둔 거예요. 글자가 차지하는 칸보다 한 칸이 더 필요해요.
- 큰따옴표로 적으면 끝 표시가 저절로 붙어요.
- 이름을 받을 때는 `scanf("%19s", name)`처럼, 칸 개수보다 하나 작은 숫자를 적고 `&`는 안 붙여요.
- 연습 폴더에서는 한글 한 글자가 두 칸이에요.

</div>

이제 한 줄로 늘어선 칸은 다룰 수 있어요. 그런데 극장 자리처럼 줄도 있고 칸도 있으면 어떻게 할까요? 영화표를 들고 왔는데, 내 자리에 다른 사람이 앉아 있어요.
