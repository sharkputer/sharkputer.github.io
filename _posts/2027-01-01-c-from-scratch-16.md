---
title: "C언어 처음부터 16편 — 포인터와 문자열: 간판 한 글자 고쳤더니 꺼져요"
date: 2027-01-01 21:20:00 +0900
categories: [C언어]
tags: [c, 포인터, 문자열, const, strcmp]
series: c-from-scratch
series_order: 16
scene: "간판 한 글자 고쳤더니 꺼져요"
format: story
audience: 11편의 문자열과 13·14편의 포인터를 읽은 사람. 문자열을 고치다가 프로그램이 꺼지거나, ==로 비교했는데 늘 다르다고 나와서 찾아온 사람
keywords: [C언어 문자열 포인터, char 포인터 배열 차이, 문자열 수정 오류, 문자열 비교 strcmp, const char]
description: 똑같이 생긴 문자열인데 어떤 것은 고칠 수 있고 어떤 것은 고치면 꺼져요. 두 가지가 어떻게 다른지, 이름은 왜 strcmp로 비교하는지 봐요.
guide: >-
  고칠 수 있는 문자열과 고치면 안 되는 문자열을 가려내고, 문자열을 비교하는 법을 배워요.
  같은 이름을 넣었는데 다르다고 나와서 왔다면 [여기](#이름이-같은데-모르는-손님)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(점원, 벽, 붓) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "String literals"
    url: https://en.cppreference.com/w/c/language/string_literal
    note: "큰따옴표로 적은 글자는 고치면 안 되고, 고치면 어떻게 될지 정해져 있지 않다는 근거"
  - title: "Array initialization: Initialization from strings"
    url: https://en.cppreference.com/w/c/language/array_initialization
    note: "char 배열은 큰따옴표의 글자를 베껴 담는다는 근거"
  - title: "strcmp"
    url: https://en.cppreference.com/w/c/string/byte/strcmp
    note: "두 문자열이 같으면 0을 돌려준다는 근거"
  - title: "strcpy"
    url: https://en.cppreference.com/w/c/string/byte/strcpy
    note: "끝 표시까지 베끼고, 받는 칸이 모자라면 안 된다는 근거"
---

사탕 가게 간판을 걸었는데 글자가 틀렸어요. `Candy Shop`이라고 써야 할 것을 `Cendy Shop`이라고 썼네요. 1번 칸의 `e`만 `a`로 고치면 되겠죠? `sign.c`를 새로 만들어서 실행해 보세요.

{% include pic.html src="/assets/img/c-from-scratch/16/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 sign.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 sign.c로 치고 Enter." %}

```c
#include <stdio.h>

int main(void) {
    char *sign = "Cendy Shop";

    printf("%s\n", sign);
    sign[1] = 'a';
    printf("%s\n", sign);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/16/play/2-1-wall.webp" w=778 h=490 alt="sign.c를 실행한 VS Code. 빨간 상자 1은 실행 버튼, 2는 코드의 sign[1] = 'a';, 3은 터미널에 나온 마지막 글자 Cendy Shop이다." cap="① 버튼을 눌렀더니, ② 한 글자를 고치는 줄에서 꺼져서 ③ 틀린 간판까지만 나왔어요." %}

고친 간판이 안 나와요. 글자를 고치는 줄에서 프로그램이 꺼진 거예요. 문제 탭도 조용해요.

## 벽에 새긴 글자

`char *sign`은 13편에서 본 포인터예요. `char` 상자의 주소를 담아요. 그러니까 `sign`에는 글자가 들어 있는 게 아니라, **글자가 있는 곳**이 들어 있어요.

그럼 글자는 어디에 있을까요? 코드에 큰따옴표로 적은 글자는 프로그램이 따로 마련한 자리에 놓여요. 벽에 새긴 글자처럼 **읽을 수는 있지만 고치면 안 되는 자리**예요.

{% include art.html f="c-from-scratch/16-wall" cap="① sign은 벽 글자가 있는 곳만 알아요. ② 그 벽을 고치려다 꺼졌어요." %}

1. `sign`에는 벽 글자의 첫 칸 주소가 들어 있어요. 그래서 `printf`로 읽는 건 잘 돼요.
2. `sign[1] = 'a'`는 벽에 새긴 글자를 고치라는 말이에요. 제 컴퓨터는 그 자리에서 프로그램을 꺼 버렸어요.

C는 벽 글자를 고치면 어떻게 될지 정해 두지 않았어요. 그래서 다른 컴퓨터에서는 다르게 움직일 수도 있어요. 어느 쪽이든 하면 안 되는 일이에요.

## 내 칸에 베껴 오기

고치고 싶으면 벽 글자를 **내 칸으로 베껴 오면** 돼요. `sign` 앞의 별을 지우고, `sign` 뒤에 대괄호 `[]`를 붙이는 게 전부예요. `sign.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    char sign[] = "Cendy Shop";

    printf("%s\n", sign);
    sign[1] = 'a';
    printf("%s\n", sign);
    return 0;
}
```

```text
Cendy Shop
Candy Shop
```

이번에는 고쳐졌어요.

{% include art.html f="c-from-scratch/16-mine" cap="① 벽 글자를 내 칸으로 베끼고, ② 내 칸에서 고쳐요." %}

`char sign[]`은 11편에서 만든 칸막이 상자예요. 큰따옴표의 글자를 한 칸에 하나씩 베껴 담고, 끝 표시까지 넣어 줘요. 이 칸은 우리 것이니까 마음대로 고쳐도 돼요.

| 이렇게 만들면 | 들어 있는 것 | 글자를 고쳐도 되나요? |
|---|---|---|
| `char *sign = "Cendy Shop";` | 벽 글자가 있는 곳 | 안 돼요 |
| `char sign[] = "Cendy Shop";` | 베껴 온 글자 | 돼요 |

### 고치면 안 된다고 미리 적어 두기

꺼진 다음에 아는 것보다, 번역가가 미리 알려 주면 좋겠죠? `sign.c`를 맨 처음 코드로 되돌리고, `char *sign` 앞에 `const`를 붙여서 실행해 보세요. `const`는 **이 글자는 안 고치겠다**는 약속이에요.

```c
#include <stdio.h>

int main(void) {
    const char *sign = "Cendy Shop";

    printf("%s\n", sign);
    sign[1] = 'a';
    printf("%s\n", sign);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/16/play/3-1-const.webp" w=778 h=490 alt="const를 붙인 코드를 실행한 화면. 빨간 상자 1은 코드의 const char *sign, 2는 문제 탭의 assignment of read-only location '*(sign + 1)'이라는 에러다. 그 윗줄에는 VS Code가 한글로 적은 에러가 있다." cap="① const를 붙였더니 ② 읽기만 하는 자리를 고치려 했다고 알려 줘요." %}

번역가가 알려 준 에러는 이거예요.

```text
assignment of read-only location '*(sign + 1)'
```

`read-only`는 읽기만 하는 곳이라는 뜻이고, `*(sign + 1)`은 14편에서 본 것처럼 `sign[1]`과 같은 말이에요. 화면에서 그 위에 있는 한글 줄은 VS Code가 같은 실수를 따로 알려 준 거고요. 프로그램이 꺼지기 전에, 번역하다가 잡혔어요. 그래서 큰따옴표로 적은 글자를 가리킬 때는 **늘 `const char *`로** 적는 게 좋아요.

글자를 안 고치겠다고 했을 뿐이라, `sign`에 **다른 주소를 적는 건** 괜찮아요. `sign[1] = 'a';` 줄을 이걸로 바꾸면 잘 돌아가요.

```c
    sign = "Candy Shop";
```

벽 글자를 고친 게 아니라, 옆에 새로 새긴 `Candy Shop`을 가리키게 한 거예요. 지도에 적힌 주소만 바꿔 적은 셈이죠.

## 이름이 같은데 모르는 손님 {#이름이-같은데-모르는-손님}

간판을 고쳤으니 손님을 맞이해 볼까요? 단골손님 `Jiu`가 오면 알아보게 만들었어요. `sign.c`를 이걸로 바꾸고 실행해서, `Jiu`라고 쳐 보세요.

```c
#include <stdio.h>

int main(void) {
    char name[20];

    printf("이름이 뭐예요? ");
    scanf("%19s", name);
    if (name == "Jiu") {
        printf("단골손님이네요!\n");
    } else {
        printf("처음 뵙겠습니다\n");
    }
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/16/play/4-1-same.webp" w=778 h=570 alt="이름을 ==로 비교한 코드를 실행한 화면. 빨간 상자 1은 코드의 name == &quot;Jiu&quot;, 2는 터미널에서 이름을 묻는 말에 Jiu라고 대답한 줄, 3은 처음 뵙겠습니다이다." cap="① ==로 비교했더니, ② Jiu라고 했는데도 ③ 모르는 손님이래요." %}

철자까지 똑같은데 처음 본대요. 아래쪽의 문제 탭을 눌러 보면 이런 경고가 있어요.

```text
comparison with string literal results in unspecified behavior
```

큰따옴표로 적은 글자를 `==`로 비교하면 믿을 수 없다는 말이에요. 왜 그럴까요? 14편에서 배열 이름만 적으면 **첫 칸의 주소**가 된다고 했죠. 큰따옴표로 적은 글자도 마찬가지예요. 그래서 `==`는 글자가 아니라 **주소 두 개**를 비교해요. `name` 칸과 벽은 서로 다른 곳이니, 글자가 똑같아도 늘 다르다고 나와요.

{% include art.html f="c-from-scratch/16-same" cap="글자가 같아도 있는 곳이 달라서, ==는 다르다고 해요." %}

우리가 궁금한 건 어디에 있는지가 아니라 뭐라고 적혀 있는지예요. 이 일은 `string.h`에 있는 `strcmp`가 해 줘요. 11편의 접힌 상자에 잠깐 나왔던 함수예요. `sign.c`를 이걸로 바꾸고 다시 `Jiu`라고 쳐 보세요.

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

{% include art.html f="c-from-scratch/16-strcmp" cap="두 주소로 찾아가서, 다른 글자나 끝 표시가 나올 때까지 한 글자씩 비교해요." %}

`strcmp`는 두 문자열이 **같으면 0, 다르면 0이 아닌 수**를 돌려줘요. 0은 '다른 데가 없다'라고 생각하면 덜 헷갈려요. `if`는 0이 아니면 맞다고 보니까, `== 0`을 빼먹으면 거꾸로 모르는 손님에게 단골이라고 해요.

<details markdown="1">
<summary>더 알아보기: 간판을 통째로 바꾸려면</summary>

칸막이 상자로 만든 `sign`에 새 글자를 통째로 넣어 볼게요.

```c
    char sign[20] = "Candy Shop";

    sign = "Jelly Shop";
```

번역이 안 되고 이런 에러가 나요.

```text
assignment to expression with array type
```

처음 만들 때가 아니면, 배열에는 `=`로 글자를 한꺼번에 넣을 수 없어요. 한 칸씩 베껴 넣어야 하는데, 이 일을 `strcpy`가 해 줘요.

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char sign[20] = "Candy Shop";

    strcpy(sign, "Jelly Shop");
    printf("%s\n", sign);
    return 0;
}
```

```text
Jelly Shop
```

괄호 안에는 **받는 쪽을 먼저**, 베낄 글자를 나중에 적어요. `strcpy`는 받는 쪽이 몇 칸인지 몰라요. 새 글자와 끝 표시까지 다 들어갈 만큼 칸을 넉넉하게 만들어 두세요.

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 가게 뒷문에 비밀번호를 달아 보세요. 비밀번호는 `candy7`이에요. 맞으면 `문이 열렸어요`를 찍고 끝나요. 틀릴 때마다 `틀렸어요`를 찍고, 세 번 틀리면 `문이 잠겼어요`가 나와야 해요.
2. `Candy and Jelly`의 빈칸을 모두 `-`로 바꿔서 `Candy-and-Jelly`를 찍어 보세요. 글자를 고칠 거니까 어떻게 만들어야 할까요?

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char word[20];

    for (int i = 0; i < 3; i++) {
        printf("비밀번호? ");
        scanf("%19s", word);
        if (strcmp(word, "candy7") == 0) {
            printf("문이 열렸어요\n");
            return 0;
        }
        printf("틀렸어요\n");
    }
    printf("문이 잠겼어요\n");
    return 0;
}
```

```text
비밀번호? jelly1
틀렸어요
비밀번호? candy7
문이 열렸어요
```

`main`에서 `return`을 만나면 남은 줄이 있어도 프로그램이 끝나요. 그래서 맞힌 다음에는 다시 묻지 않아요.

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    char sign[] = "Candy and Jelly";

    for (int i = 0; sign[i] != '\0'; i++) {
        if (sign[i] == ' ') {
            sign[i] = '-';
        }
    }
    printf("%s\n", sign);
    return 0;
}
```

```text
Candy-and-Jelly
```

고칠 글자라서 `char sign[]`으로 베껴 왔어요. 그리고 `sign[i] == ' '`에는 `==`를 썼죠? **한 글자끼리는** 주소가 아니라 글자를 바로 비교하니까 `==`가 맞아요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- `char *sign = "…"`에는 글자가 있는 곳만 들어 있어요. 그 글자는 고치면 안 돼요.
- `char sign[] = "…"`은 글자를 내 칸에 베껴 와요. 고쳐도 돼요.
- 고치지 않을 글자를 가리킬 때는 `const char *`로 적어요. 실수하면 번역할 때 잡혀요.
- 문자열끼리는 `==`가 아니라 `strcmp`로 비교해요. 같으면 0이에요.

</div>

간판도 걸었고 단골손님도 알아봐요. 이제 메뉴판을 만들 차례예요. 그런데 '사탕'은 짧고 '초콜릿 쿠키'는 훨씬 길어요. 이름마다 길이가 다른데 칸을 몇 개씩 만들어야 할까요?
