---
title: "C언어 처음부터 20편 — 파일 입출력: 껐다 켰더니 장부가 백지가 됐어요"
date: 2027-01-01 21:45:00 +0900
categories: [C언어]
tags: [c, 파일 입출력, fopen, fprintf, fscanf]
series: c-from-scratch
series_order: 20
scene: "껐다 켰더니 장부가 백지가 됐어요"
format: story
audience: 13편의 포인터와 NULL, 6편의 while을 읽은 사람. 프로그램을 꺼도 값이 남게 하고 싶거나, 파일에 적었더니 앞의 내용이 사라져서 찾아온 사람
keywords: [C언어 파일 입출력, fopen w a r 차이, fprintf, fscanf, 파일 내용이 지워져요]
description: 프로그램을 끄면 상자 속 숫자는 모두 사라져요. 파일에 적고, 이어 적고, 다시 읽어서 껐다 켜도 남는 장부를 만들어 봐요.
guide: >-
  프로그램이 끝나도 남는 파일에 쓰고, 이어 쓰고, 읽는 법을 배워요.
  파일에 적었더니 앞의 내용이 사라져서 왔다면 [여기](#한-번-더-적었더니)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(사람, 장부, 상자) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "fopen"
    url: https://en.cppreference.com/w/c/io/fopen
    note: "w는 있던 내용을 지우고, a는 끝에 덧붙이고, r은 없는 파일이면 NULL을 돌려준다는 근거"
  - title: "fscanf"
    url: https://en.cppreference.com/w/c/io/fscanf
    note: "읽어서 채운 개수를 돌려주고, 더 읽을 것이 없으면 EOF를 돌려준다는 근거"
  - title: "fclose"
    url: https://en.cppreference.com/w/c/io/fclose
    note: "모아 둔 글자를 파일에 옮겨 적고 닫는다는 근거"
---

판 사탕을 모두 더해 주는 프로그램이에요. 손님이 사 갈 때마다 켜서 개수를 넣을 거예요. `sell.c`를 새로 만들어서 **두 번** 실행해 보세요. 처음에는 `5`, 다음에는 `3`이라고 쳐요.

{% include pic.html src="/assets/img/c-from-scratch/20/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 sell.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 sell.c로 치고 Enter." %}

```c
#include <stdio.h>

int main(void) {
    int sold;
    int total = 0;

    printf("몇 개 팔았어요? ");
    scanf("%d", &sold);
    total = total + sold;
    printf("지금까지 %d개\n", total);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/20/play/2-1-forget.webp" w=778 h=522 alt="sell.c를 두 번 실행한 VS Code. 빨간 상자 1은 터미널의 지금까지 5개, 2는 다시 실행해서 나온 지금까지 3개다." cap="① 5개를 팔고 ② 3개를 또 팔았는데, 8개가 아니라 3개래요." %}

프로그램이 끝나면 그 안의 상자는 모두 치워져요. 9편에서 함수가 끝나면 책상을 치우던 것처럼요. 다시 켜면 `total`은 또 0부터 시작해요.

껐다 켜도 남게 하려면 프로그램 **밖에** 적어 둬야 해요. 장부처럼요. 컴퓨터에서는 그게 **파일**이에요.

{% include art.html f="c-from-scratch/20-keep" cap="상자는 프로그램과 함께 사라지지만, 파일은 남아요." %}

## 장부에 적어요

`sell.c`를 이걸로 바꾸고 실행해서 `5`라고 쳐 보세요.

```c
#include <stdio.h>

int main(void) {
    int sold;

    printf("몇 개 팔았어요? ");
    scanf("%d", &sold);

    FILE *book = fopen("ledger.txt", "w");
    if (book == NULL) {
        printf("장부를 못 열었어요\n");
        return 1;
    }
    fprintf(book, "%d\n", sold);
    fclose(book);
    printf("장부에 적었어요\n");
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/20/play/3-1-write.webp" w=778 h=628 alt="파일에 적는 sell.c를 실행한 화면. 빨간 상자 1은 코드의 fopen, 2는 fprintf, 3은 fclose, 4는 터미널의 장부에 적었어요다." cap="① 장부를 펴고 ② 적고 ③ 덮었더니 ④ 적었다고 나와요." %}

왼쪽 파일 목록에 `ledger.txt`가 새로 생겼어요. `ledger`는 장부라는 뜻이에요. 눌러 보세요.

{% include shot.html src="/assets/img/c-from-scratch/20/play/3-2-ledger.webp" w=640 h=170 alt="탐색기에서 ledger.txt를 연 화면. 빨간 상자 1은 목록의 ledger.txt, 2는 파일 안에 적힌 5다." cap="① ledger.txt를 눌렀더니 ② 정말 5가 적혀 있어요." %}

{% include art.html f="c-from-scratch/20-steps" cap="① 펴고 ② 적고 ③ 덮어요." %}

1. `fopen("ledger.txt", "w")` — 장부를 펴요. 앞은 파일 이름이고, 뒤의 `"w"`는 쓰겠다(write)는 뜻이에요. `stdio.h`에는 펴 둔 장부를 다루는 `FILE`이라는 종류가 미리 들어 있어요. `fopen`이 그 장부가 있는 곳을 돌려주니까 포인터 `FILE *`에 담아요.
2. `fprintf(book, "%d\n", sold)` — `printf`와 똑같은데, 맨 앞에 어느 장부인지 적어요. 화면 대신 장부에 찍혀요.
3. `fclose(book)` — 다 적었으면 덮어요. 덮어야 적은 것이 파일에 확실히 남아요.

`fopen`도 못 열면 `NULL`을 돌려줘요. 18편의 `malloc`처럼 바로 다음 줄에서 확인해요.

### 한 번 더 적었더니 {#한-번-더-적었더니}

3개를 또 팔았어요. 위쪽 탭을 눌러 아까 `5`를 적은 `sell.c`로 돌아가세요. 코드는 그대로 두고 한 번 더 실행해서 `3`이라고 쳐요. 그리고 `ledger.txt`를 다시 보세요.

{% include shot.html src="/assets/img/c-from-scratch/20/play/3-3-gone.webp" w=640 h=170 alt="다시 실행한 뒤 ledger.txt를 연 화면. 빨간 상자 1은 목록의 ledger.txt, 2는 파일 안에 하나만 남은 3이다." cap="① 장부를 다시 봤더니 ② 5는 없어지고 3만 있어요." %}

`"w"`는 **새로 쓰기**예요. 이미 있던 장부도 백지로 만들고 처음부터 적어요. 지워도 되는지 묻지도 않아요. 그래서 소중한 파일의 이름을 적으면 큰일 나요.

앞의 글 뒤에 이어서 적으려면 `sell.c`로 돌아가 `fopen` 줄의 `"w"`를 `"a"`로 바꿔요. 덧붙인다(append)는 뜻이에요.

```c
    FILE *book = fopen("ledger.txt", "a");
```

바꾼 다음 한 번 실행해서 `4`, 한 번 더 실행해서 `6`을 넣고 `ledger.txt`를 열어 보세요.

{% include shot.html src="/assets/img/c-from-scratch/20/play/4-1-append.webp" w=640 h=210 alt="이어 쓰기로 두 번 적은 뒤 ledger.txt를 연 화면. 빨간 상자 1은 목록의 ledger.txt, 2는 파일 안에 세 줄로 적힌 3, 4, 6이다." cap="① 장부에 ② 3, 4, 6이 차례로 남았어요." %}

{% include art.html f="c-from-scratch/20-modes" cap="따옴표 안의 한 글자가 장부를 어떻게 펼지 정해요." %}

## 장부를 읽어요

이제 장부에 적힌 것을 읽어서 더해 봐요. `sell.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    int sold;
    int total = 0;

    FILE *book = fopen("ledger.txt", "r");
    if (book == NULL) {
        printf("장부를 못 열었어요\n");
        return 1;
    }
    while (fscanf(book, "%d", &sold) == 1) {
        printf("%d개\n", sold);
        total = total + sold;
    }
    fclose(book);
    printf("모두 %d개\n", total);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/20/play/5-1-read.webp" w=778 h=664 alt="파일을 읽는 sell.c를 실행한 화면. 빨간 상자 1은 코드의 &quot;r&quot;, 2는 fscanf(book, &quot;%d&quot;, &amp;sold) == 1, 3은 터미널의 모두 13개다." cap="① 읽겠다고 펴서 ② 하나씩 읽어 더했더니 ③ 모두 13개예요." %}

`"r"`은 읽겠다(read)는 뜻이에요. `fscanf`는 `scanf`와 똑같은데, 키보드 대신 장부에서 읽어요. 여기도 맨 앞에 어느 장부인지 적어요. `%d`는 줄바꿈을 알아서 건너뛰니까, 적을 때 넣은 `\n`을 읽을 때는 안 적어도 돼요.

`== 1`은 뭘까요? `fscanf`는 **몇 개를 읽었는지**를 돌려줘요. `%d` 하나를 잘 읽으면 1이에요. 장부 끝까지 가서 더 읽을 것이 없으면 1이 아닌 수를 돌려주고, 그때 `while`이 멈춰요. 장부에 몇 줄이 있는지 몰라도 끝까지 읽을 수 있어요.

{% include art.html f="c-from-scratch/20-read" cap="① 3, ② 4, ③ 6을 차례로 읽고, ④ 더 없으면 멈춰요." %}

### 이름을 잘못 적으면

`fopen` 줄의 `"ledger.txt"`에서 `d`를 빼서 `"leger.txt"`로 바꾸고 실행해 보세요.

{% include shot.html src="/assets/img/c-from-scratch/20/play/5-2-wrong.webp" w=778 h=610 alt="파일 이름을 leger.txt로 잘못 적고 실행한 화면. 빨간 상자 1은 코드의 &quot;leger.txt&quot;, 2는 if (book == NULL), 3은 터미널의 장부를 못 열었어요다." cap="① 없는 이름을 적었더니 ② NULL을 받아서 ③ 못 열었다고 하고 끝났어요." %}

`"r"`은 **있는 장부만** 열어요. 없으면 `NULL`을 돌려줘요. 확인하는 `if`를 빼고 실행했더니, 제 컴퓨터에서는 에러도 없이 `모두 0개`라고 나왔어요. 못 연 건지 빈 장부인지 알 수가 없죠. 다른 컴퓨터에서는 꺼질 수도 있고요.

`"w"`와 `"a"`는 반대로, 없으면 새로 만들어요. 그래서 이름을 잘못 적어도 아무 말 없이 엉뚱한 장부가 하나 생겨요. 분명히 적었는데 안 보이면 파일 이름부터 보세요.

<details markdown="1">
<summary>더 알아보기: 장부는 어디에 생기나요?</summary>

이름만 적으면 **프로그램을 실행한 폴더**에 생겨요. 터미널에 `PS C:\c-lecture>`라고 적혀 있죠? 그 폴더예요. ▷로 실행하면 늘 연습 폴더라서 왼쪽 목록에 바로 보여요.

</details>

<details markdown="1">
<summary>더 알아보기: 한글을 적으면 깨져 보여요</summary>

장부에 `사탕 5개`라고 적어 봤더니, VS Code로 열었을 때 한글만 이상한 모양으로 보여요. 파일이 망가진 건 아니에요. 우리 프로그램과 VS Code가 한글을 적는 규칙이 서로 달라서 그래요.

깨져 보이는 파일을 연 채로, VS Code 창의 맨 아래 띠 오른쪽에 있는 `UTF-8`을 누르고, 「인코딩하여 다시 열기(Reopen with Encoding)」를 고르고, `Korean`이라고 쳐서 `Korean (EUC-KR)`을 고르세요. 그러면 제대로 보여요.

</details>

<details markdown="1">
<summary>더 알아보기: 덮는 걸 잊으면</summary>

`fprintf`로 적은 글자는 곧바로 파일에 가지 않고, 잠시 모아 두었다가 한꺼번에 옮겨 적어요. `fclose`는 모아 둔 것을 마저 적고 덮어요.

프로그램이 잘 끝나면 `fclose`를 잊어도 끝날 때 대신 덮어 줘요. 그런데 중간에 꺼지면 이야기가 달라요. 장부에 적고 나서 덮기 전에, 일부러 틀린 코드를 넣어 프로그램이 꺼지게 해 봤어요. 그랬더니 파일은 생겼는데 안은 비어 있었어요. 다 적었으면 바로 덮으세요.

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 처음에 하려던 것을 완성해 보세요. 개수를 묻고, 장부에 이어 적고, 장부를 처음부터 읽어서 `지금까지 8개`처럼 찍어요. 앞의 장부와 섞이지 않게 파일 이름은 `day.txt`로 하세요. 처음에 5, 다음에 3을 넣으면 8개가 나와야 해요.
2. 19편의 도시락을 장부에 적어 보세요. 이름과 개수 칸이 있는 도시락을 세 개 만들어 `guest.txt`에 `Jiu 2`처럼 한 줄씩 적고, 다시 읽어서 `Jiu 2개`처럼 찍어요. 이름과 개수, 두 개를 읽으니까 `fscanf`는 몇을 돌려줄까요?

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int sold;
    int total = 0;

    printf("몇 개 팔았어요? ");
    scanf("%d", &sold);

    FILE *book = fopen("day.txt", "a");
    if (book == NULL) {
        printf("장부를 못 열었어요\n");
        return 1;
    }
    fprintf(book, "%d\n", sold);
    fclose(book);

    book = fopen("day.txt", "r");
    if (book == NULL) {
        printf("장부를 못 열었어요\n");
        return 1;
    }
    while (fscanf(book, "%d", &sold) == 1) {
        total = total + sold;
    }
    fclose(book);
    printf("지금까지 %d개\n", total);
    return 0;
}
```

처음 실행하고 `5`라고 쳤을 때

```text
몇 개 팔았어요? 5
지금까지 5개
```

다시 실행하고 `3`이라고 쳤을 때

```text
몇 개 팔았어요? 3
지금까지 8개
```

이어 쓰기로 펴서 적고 덮은 다음, 읽기로 다시 폈어요. 이제 껐다 켜도 안 잊어버려요.

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

struct guest {
    char name[20];
    int count;
};

int main(void) {
    struct guest list[3] = {
        {"Jiu", 2},
        {"Minjun", 9},
        {"Sora", 4}
    };

    FILE *book = fopen("guest.txt", "w");
    if (book == NULL) {
        printf("장부를 못 열었어요\n");
        return 1;
    }
    for (int i = 0; i < 3; i++) {
        fprintf(book, "%s %d\n", list[i].name, list[i].count);
    }
    fclose(book);

    struct guest who;

    book = fopen("guest.txt", "r");
    if (book == NULL) {
        printf("장부를 못 열었어요\n");
        return 1;
    }
    while (fscanf(book, "%19s %d", who.name, &who.count) == 2) {
        printf("%s %d개\n", who.name, who.count);
    }
    fclose(book);
    return 0;
}
```

```text
Jiu 2개
Minjun 9개
Sora 4개
```

이름과 개수를 모두 읽으면 2를 돌려주니까 `== 2`로 확인해요. `who.name`은 배열이라 이름만 적으면 첫 칸의 주소지만, `who.count`는 상자 하나라서 `&`를 붙였어요. 이름 칸이 20칸이라 끝 표시 자리를 빼고 19글자까지만 받으려고 `%19s`라고 적었어요. `%s`는 빈칸에서 멈추니까 이 장부에는 빈칸이 든 이름을 적으면 안 돼요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 프로그램이 끝나도 남기려면 파일에 적어요. `fopen`으로 펴고, `fprintf`로 적고, `fclose`로 덮어요.
- `"w"`는 지우고 새로 쓰기, `"a"`는 이어 쓰기, `"r"`은 읽기예요.
- 못 열면 `NULL`이니까 펴자마자 확인해요.
- `fscanf`는 읽은 개수를 돌려줘요. 하나씩 읽을 때 `while (fscanf(…) == 1)`이라고 쓰면 장부 끝까지 읽어요.

</div>

왼쪽 목록을 한 번 더 볼까요? `ledger.txt`는 우리가 만들었어요. 그런데 만든 적 없는 `sell.exe`도 있네요. 이건 언제, 누가 만든 걸까요?
