---
title: "C언어 처음부터 1편 — 버튼 하나로 첫 인사 '안녕!'"
date: 2026-12-29 16:25:00 +0900
categories: [C언어]
tags: [c, vscode, gcc, msys2, 개발환경]
series: c-from-scratch
series_order: 1
scene: "컴퓨터가 나한테 \"안녕!\" 하고 인사해요"
format: story
image: /assets/img/c-from-scratch/01/hello-button.jpg
audience: 프로그래밍이 처음인 사람. Windows PC 한 대만 있으면 돼요
keywords: [C언어 시작, VS Code C언어, VS Code C 실행 버튼, MSYS2 gcc, 컴파일이란]
description: 컴퓨터가 "안녕!" 하고 인사하게 만들어요. 한 번만 준비해 두면 다음부터는 버튼 하나만 누르면 돼요.
guide: >-
  앞쪽 절반은 준비, 뒤쪽 절반은 만들어 보기예요. 준비는 처음 한 번만 하면 돼요.
  복습하러 왔다면 맨 끝의 [오늘 배운 것](#오늘-배운-것)만 보세요.
history:
  - version: "1"
    date: 2026-12-29
    note: 처음 공개
    env: Windows 11 · VS Code 1.151.0 · C/C++ 확장 1.35.6 · MSYS2 gcc 16.2.0(Rev7)
made:
  tool: Claude Code 2.1.352·2.1.354(VS Code 확장)·2.1.358(Hide), Antigravity 1.6.4·1.6.5(검토, 그림)
  ai:
    - model: opus-5.6-xhigh
      did: 글 쓰기, 비유 그림 구성하기(종이, 말풍선, 화살표, 배치), 실행 버튼 설정 만들고 시험하기, 화면 찍기
    - model: opus-5.5-xhigh
      did: 설치 순서 정리와 설치 화면 찍기
    - model: gemini-image
      did: 비유 그림에 나오는 캐릭터와 물건(번역가 gcc, 사람, 컴퓨터, 상자, 사탕 등) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 버튼으로 실행하기, 원리를 그림으로 보여 주기, 처음 배우는 사람이 흥미를 잃지 않게 쓰기라는 방향을 정하고, 번역가 캐릭터와 그림체를 골랐어요.
sources:
  - title: "Using GCC with MinGW"
    url: https://code.visualstudio.com/docs/cpp/config-mingw
    note: "MSYS2에서 gcc를 까는 명령"
  - title: "Getting Started - MSYS2"
    url: https://www.msys2.org/
    note: "설치 파일, 기본 설치 폴더"
---

컴퓨터가 나한테 "안녕!" 하고 인사하게 만들어 볼 거예요.

말로 시키면 좋겠지만 컴퓨터는 우리말도 영어도 몰라요. 0과 1로 된 자기 말만 알아들어요. 그 말을 우리가 직접 쓰기는 너무 힘드니까, 사람이 쓰기 좋은 말을 따로 만들고 **번역가**를 두기로 했어요. 그 말 가운데 하나가 C이고, 오늘 만날 번역가의 이름은 **gcc**예요.

{% include art.html f="c-from-scratch/01-translate" cap="이렇게 옮기는 일을 '컴파일'이라고 불러요. 어려운 말 같지만 번역이에요." %}

필요한 건 세 가지예요. 글을 쓸 책상, 번역가, 그리고 연습할 폴더.

{% include art.html f="c-from-scratch/01-three" cap="셋 다 무료이고, 오늘 한 번만 준비하면 돼요." %}

준비하는 동안은 조금 지루할 수 있어요. 여기만 지나면 다음 글부터는 버튼만 눌러요. 화면에서 어디를 눌러야 할지 헷갈리면 바로 아래 **그림 보기**를 열어 보세요.

<div class="bar-here"></div>

## 책상 놓기: VS Code

VS Code는 코드를 쓰는 프로그램이에요.

1. [code.visualstudio.com/Download](https://code.visualstudio.com/Download)에서 **Download for Windows**를 눌러 받고, 받은 파일을 두 번 눌러요. 설치 창이 뜨면 **동의합니다**를 고르고, 그다음부터는 바꿀 것 없이 **다음**을 눌러 끝까지 가요.

   {% include pic.html src="/assets/img/c-from-scratch/01/steps/1-2-add-to-path.webp" w=820 h=560 t="설치 창" drawn=true alt="VS Code 설치 창의 추가 작업 선택 화면을 따라 그린 그림. 빨간 상자 1은 체크된 'PATH에 추가(다시 시작한 후 사용 가능)', 2는 아래쪽 다음 버튼이다." cap="체크된 것은 그대로 두고 다음을 누르면 돼요." %}

2. 처음 켜면 로그인하라는 창이 떠요. 오른쪽 아래 **Continue without Signing In**(로그인하지 않고 계속)을 누르고, 이어서 마음에 드는 색을 골라요.

   {% include pic.html src="/assets/img/c-from-scratch/01/steps/1-3-continue-without-sign-in.webp" w=961 h=572 t="로그인 없이 넘어가는 곳" alt="VS Code를 처음 켰을 때 뜨는 Welcome to VS Code 창. 오른쪽 아래 Continue without Signing In이 빨간 상자로 표시돼 있다." cap="가운데 큰 파란 버튼 말고, 오른쪽 아래 작은 글자예요." %}

3. 화면을 한국어로 바꿔요. 왼쪽 세로 줄에서 네모 네 개가 붙은 **Extensions**(확장) 아이콘을 누르고, `Korean`을 검색해 맨 위에 나온 것을 **Install**(설치) 해요.

   {% include pic.html src="/assets/img/c-from-scratch/01/steps/2-1-extensions-icon.webp" w=720 h=420 t="확장 아이콘" alt="VS Code 첫 화면. 왼쪽 세로 줄에서 위에서 다섯 번째, 네모 네 개가 붙은 확장 아이콘이 빨간 상자로 표시돼 있다." cap="왼쪽 세로 줄의 다섯 번째예요." %}

   {% include pic.html src="/assets/img/c-from-scratch/01/steps/2-2-korean-install.webp" w=700 h=420 t="검색하고 설치하는 곳" alt="확장 화면에서 Korean을 검색한 결과. 빨간 상자 1은 검색 칸의 Korean, 2는 맨 위 Korean Language Pack(Microsoft)의 Install 버튼이다." cap="① Korean을 치고 → ② 맨 위 줄의 Install." %}

4. 오른쪽 아래에 뜨는 **Change Language and Restart**(언어 변경 후 다시 시작)를 눌러요. 다시 켜지면서 위쪽 메뉴가 '파일 편집 선택 영역'으로 바뀌어요.

   {% include pic.html src="/assets/img/c-from-scratch/01/steps/2-3-change-language.webp" w=640 h=280 t="다시 시작 버튼" alt="VS Code 창 오른쪽 아래 알림. Change Language and Restart 버튼이 빨간 상자로 표시돼 있다." cap="창 오른쪽 아래 구석에 떠요. 다시 켜지지 않으면 직접 켜면 돼요." %}

5. 같은 자리에서 하나만 더 깔아요. 이번에는 `C/C++`를 검색해 Microsoft가 만든 **C/C++**를 **설치**해요. VS Code가 C를 알아보게 해 주는 부품이에요.

   {% include pic.html src="/assets/img/c-from-scratch/01/play/2-3-cpp.webp" w=720 h=420 t="C/C++ 설치하는 곳" alt="확장 화면에서 C/C++를 검색한 결과. 빨간 상자 1은 검색 칸, 2는 Microsoft C/C++의 설치 버튼이다." cap="① C/C++를 치고 → ② 설치. 비슷한 이름이 줄줄이 나오는데 이거 하나면 돼요. 끝나면 영어로 된 소개 탭이 열리는데, 닫아도 돼요." %}

책상은 다 놓았어요.

## 번역가 모셔 오기: gcc

번역가는 MSYS2라는 프로그램을 통해 데려와요. 까만 창에 명령을 한 줄 넣어야 하는데, 한 번만 하고 나면 당분간 이 창은 다시 안 봐도 돼요.

1. [msys2.org](https://www.msys2.org/)에서 `msys2-x86_64-`로 시작하는 파일을 받아 실행하고, **Next**만 눌러 끝까지 가요. 설치 폴더 `C:\msys64`는 바꾸지 마세요. 나중에 버튼이 이 자리에서 번역가를 찾거든요.

   {% include pic.html src="/assets/img/c-from-scratch/01/steps/4-1-install-folder.webp" w=798 h=488 t="설치 폴더 화면" alt="MSYS2 설치 창의 Installation Folder 화면. 빨간 상자 1은 C:₩msys64가 들어 있는 칸, 2는 Next 버튼이다." cap="① 이대로 두고 → ② Next. \가 ₩로 보이는 건 정상이에요." %}

2. **Finish**를 누르면 까만 창이 떠요. 아래 상자의 **복사**를 누른 다음(맨 앞 `$`는 빼고 복사돼요), 까만 창 안에서 **마우스 오른쪽 버튼 → Paste**로 붙여넣고 <kbd>Enter</kbd>를 눌러요.

   ```console
   $ pacman -S --needed base-devel mingw-w64-ucrt-x86_64-toolchain
   ```

   {% include pic.html src="/assets/img/c-from-scratch/01/steps/4-2-paste-menu.webp" w=273 h=200 t="오른쪽 버튼을 누르면 나오는 Paste" alt="MSYS2 터미널에서 마우스 오른쪽 버튼을 누르면 나오는 메뉴. Paste가 빨간 상자로 표시돼 있다." cap="이 창에서는 Ctrl+V가 안 돼서 이렇게 붙여넣어요. 창이 안 떴으면 시작 메뉴에서 MSYS2 UCRT64를 찾아 여세요." %}

3. 두 번 물어봐요. 처음에는 그냥 <kbd>Enter</kbd>, 다음에는 `Y`를 치고 <kbd>Enter</kbd>.

   {% include pic.html src="/assets/img/c-from-scratch/01/steps/4-3-enter.webp" w=932 h=300 t="첫 번째 물음" alt="MSYS2 터미널. 번호가 붙은 프로그램 목록 9개 아래 Enter a selection (default=all): 줄이 빨간 상자로 표시돼 있다." cap="'무엇을 설치할까요?' 그냥 Enter면 전부예요." %}

   {% include pic.html src="/assets/img/c-from-scratch/01/steps/4-4-y.webp" w=932 h=499 t="두 번째 물음" alt="MSYS2 터미널. 맨 아래 :: Proceed with installation? [Y/n] Y 줄이 빨간 상자로 표시돼 있다." cap="'설치할까요?' Y를 치고 Enter." %}

4. 글자가 한참 지나가요. 다 끝나고 맨 아래에 `$`가 다시 나오면 창을 닫아요. 이제 번역가가 우리 컴퓨터에 살아요.

   {% include pic.html src="/assets/img/c-from-scratch/01/steps/4-check-done.webp" w=932 h=499 t="다 끝난 화면" alt="MSYS2 터미널. installing 줄이 (44/44)까지 100%로 끝나고, 맨 아래 새로 나온 $ 줄이 빨간 상자로 표시돼 있다." cap="맨 아래에 $가 다시 나오고 깜빡이면 끝이에요." %}

## 연습 폴더 펼치기

원래는 VS Code에게 번역가가 어디 사는지, 버튼을 누르면 무엇을 할지 하나하나 알려 줘야 해요. 그 설정을 미리 적어 둔 폴더를 만들어 뒀으니 받아서 쓰세요.

[연습 폴더 받기 (c-lecture.zip)]({{ '/assets/files/c-lecture.zip' | relative_url }}){: .get download="c-lecture.zip"}

1. **다운로드** 폴더에서 받은 파일을 마우스 오른쪽 버튼으로 누르고 **압축 풀기**를 골라요. 저장할 폴더 칸을 지우고 `C:\c-lecture`라고 적은 다음 **압축 풀기**를 눌러요. `\`는 키보드에서 <kbd>₩</kbd>가 그려진 키예요.

   {% include pic.html src="/assets/img/c-from-scratch/01/play/3-1-unzip.webp" w=785 h=591 t="압축 풀기 창" alt="Windows의 압축(Zip) 폴더 풀기 창. 빨간 상자 1은 C:₩c-lecture라고 적은 칸, 2는 오른쪽 아래 압축 풀기 버튼이다." cap="① 원래 적혀 있던 글자를 지우고 C:₩c-lecture → ② 압축 풀기." %}

2. VS Code에서 **파일(File) > 폴더 열기(Open Folder)...** 를 누르고, **내 PC → 로컬 디스크 (C:) → c-lecture**를 찾아 **폴더 선택**을 눌러요.

   {% include pic.html src="/assets/img/c-from-scratch/01/steps/3-1-open-folder-menu.webp" w=720 h=420 t="폴더 열기 메뉴" alt="VS Code의 파일 메뉴를 펼친 모습. 빨간 상자 1은 메뉴 줄의 파일(F), 2는 폴더 열기...이다." cap="① 파일 → ② 폴더 열기." %}

   {% include pic.html src="/assets/img/c-from-scratch/01/steps/3-4-select-folder.webp" w=882 h=551 t="폴더 선택 버튼" alt="폴더 열기 창 아래쪽. 빨간 상자 1은 c-lecture가 들어 있는 폴더 칸, 2는 폴더 선택 버튼이다." cap="① 폴더 칸에 c-lecture가 보이면 → ② 폴더 선택." %}

3. VS Code는 처음 보는 폴더를 조심해요. 위쪽 띠의 **관리(Manage)**를 누르고, 이어서 **신뢰(Trust)**를 눌러 주세요. 그래야 버튼이 움직여요.

   {% include pic.html src="/assets/img/c-from-scratch/01/play/3-4-manage.webp" w=900 h=300 t="띠의 관리" alt="c-lecture 폴더를 연 VS Code. 메뉴 줄 바로 아래 제한 모드 띠에서 밑줄 친 관리가 빨간 상자로 표시돼 있다." cap="메뉴 바로 아래 띠에 있는 밑줄 친 글자예요." %}

   {% include pic.html src="/assets/img/c-from-scratch/01/play/3-5-trust.webp" w=1060 h=640 t="신뢰 버튼" alt="작업 영역 신뢰 화면. 왼쪽 칸 아래의 신뢰 버튼이 빨간 상자로 표시돼 있다." cap="이 폴더에는 설정 파일 네 개와 짧은 C 파일 하나만 들어 있어요. 누른 다음 이 화면은 Esc 키로 닫아요." %}

오른쪽에 채팅 창이 열려 있거나 알림이 떠도 모두 닫으면 돼요. 준비는 여기까지예요. 고생했어요.

## 버튼 누르기

왼쪽 목록에서 `hello.c`를 눌러 보세요. 이런 글이 적혀 있어요.

```c
#include <stdio.h>

int main(void) {
    printf("안녕!\n");
    return 0;
}
```

지금은 가운데 줄만 보면 돼요. `printf`는 '화면에 써 줘'라는 말이에요. 나머지는 앞으로 하나씩 만날 테니 그냥 두세요.

이제 이 글을 번역가에게 맡겨요. 오른쪽 위에 벌레가 붙은 버튼이 있어요. 그 옆의 작은 화살표(▾)를 누르고 **C/C++ 파일 실행(Run C/C++ File)**을 골라요.

{% include pic.html src="/assets/img/c-from-scratch/01/play/4-1-hello.webp" w=1280 h=300 t="hello.c와 버튼이 있는 곳" alt="VS Code 전체 화면 위쪽. 빨간 상자 1은 왼쪽 목록의 hello.c, 2는 오른쪽 위 벌레가 붙은 버튼 옆의 화살표다." cap="① 왼쪽 목록에서 hello.c를 누르고 → ② 오른쪽 위 구석의 ▾." %}

{% include shot.html src="/assets/img/c-from-scratch/01/play/4-2-menu.webp" w=460 h=150 alt="편집기 오른쪽 위. 빨간 상자 1은 버튼 옆 화살표, 2는 펼친 목록의 'C/C++ 파일 실행'이다." cap="① ▾ → ② C/C++ 파일 실행. 바로 위의 '디버그'는 2편에서 써 볼 거예요." %}

{% include shot.html src="/assets/img/c-from-scratch/01/play/4-3-result.webp" w=778 h=410 alt="hello.c를 실행한 VS Code. 빨간 상자 1은 ▷ 모양으로 바뀐 실행 버튼, 2는 아래 터미널에 나온 '안녕!'이다." cap="컴퓨터가 인사했어요! ② 그 윗줄은 '이 프로그램을 실행한다'는 표시예요." %}

<details markdown="1">
<summary>눌러도 아무 일이 안 일어나요</summary>

VS Code를 껐다가 다시 켜서 눌러 보세요. C/C++를 폴더보다 나중에 깔면 VS Code가 아직 못 알아봐서 그래요. 그래도 안 되면 두 가지를 봐요. 앞에서 **신뢰**를 눌렀는지, MSYS2가 `C:\msys64`에 깔렸는지.

</details>

버튼 모양도 ▷로 바뀌었죠. **다음부터는 이 ▷만 누르면 돼요.** (<kbd>Ctrl</kbd>+<kbd>F5</kbd>를 눌러도 같아요.) 한 번 누를 때마다 이런 일이 차례로 일어나요.

{% include art.html f="c-from-scratch/01-button" cap="저장하고, 번역하고, 실행하고. 버튼 하나가 세 가지를 다 해 줘요." %}

## 내 말로 바꾸기

따옴표 안의 글자는 마음대로 바꿔도 돼요. 다만 이모지와 `%`, `"`는 지금은 빼 주세요. 에러가 나거나 글자가 이상하게 나와요. 내 이름을 넣어서 바꾸고 ▷를 눌러 보세요. 끝에 있는 `\n`은 '여기서 줄을 바꿔'라는 표시니까 남겨 두고요.

{% include shot.html src="/assets/img/c-from-scratch/01/play/5-1-mine.webp" w=778 h=446 alt="printf의 따옴표 안을 '안녕, 나는 지우야!'로 바꾸고 실행한 화면. 빨간 상자 1은 바꾼 글, 2는 실행 버튼, 3은 터미널에 나온 '안녕, 나는 지우야!'다." cap="① 바꾸고 ② 누르고 ③ 확인. 앞으로 계속 할 일이 바로 이거예요." %}

두 줄로 인사하고 싶으면 `printf` 줄을 하나 더 적어요. 컴퓨터는 위에서부터 한 줄씩 차례로 해요.

## 일부러 틀려 보기

코드를 쓰다 보면 틀리는 날이 훨씬 많아요. 그러니 겁나기 전에 미리 한 번 틀려 봐요. 마지막 `printf` 줄 맨 끝의 `;`를 지우고 ▷를 눌러 보세요.

{% include shot.html src="/assets/img/c-from-scratch/01/play/6-1-semicolon.webp" w=778 h=414 alt="세미콜론을 지우고 실행한 화면. 빨간 상자 1은 빨간 물결이 생긴 return 0; 줄, 2는 아래 문제 탭의 ';'가 필요합니다.라는 줄이다." cap="인사 대신 아래쪽에 문제 목록이 나왔어요. 같은 말을 gcc는 영어로, VS Code는 한국어로 해 줬네요." %}

`;`는 우리 글의 마침표예요. 마침표가 없으니 번역가는 문장이 아직 안 끝난 줄 알고 다음 줄까지 읽다가 멈춘 거예요. 그래서 빨간 물결이 멀쩡한 다음 줄 `return` 밑에도 생겼어요.

{% include art.html f="c-from-scratch/01-semicolon" cap="빨간 물결이 생긴 줄이 멀쩡해 보이면, 바로 윗줄 끝을 보세요." %}

에러는 혼내는 말이 아니라 '여기를 못 읽었어요'라는 쪽지예요. `;`를 다시 적고 ▷를 누르면 언제 그랬냐는 듯 인사해요.

<div class="try" markdown="1">

## 해 보기 {#해-보기}

`printf`를 세 번 써서 세 줄짜리 자기소개를 만들어 보세요. 이름, 좋아하는 것, 오늘 기분처럼요.

<details markdown="1">
<summary>이렇게 하면 돼요</summary>

```c
#include <stdio.h>

int main(void) {
    printf("나는 지우야.\n");
    printf("떡볶이를 좋아해.\n");
    printf("오늘은 C를 시작해서 신나!\n");
    return 0;
}
```

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 사람이 쓴 C를 컴퓨터 말로 옮기는 일이 **컴파일**, 옮겨 주는 프로그램이 **gcc**예요.
- ▷를 누르면 저장, 컴파일, 실행을 한 번에 해요. (<kbd>Ctrl</kbd>+<kbd>F5</kbd>도 같아요)
- `printf("…");`는 화면에 글자를 써요. `\n`은 줄 바꾸기예요.
- 문장 끝에는 `;`. 빨간 물결이 생기면 **그 줄과 바로 윗줄 끝**을 봐요.

</div>

다음에도 `c-lecture` 폴더를 열고 ▷만 누르면 돼요. 이제 준비는 다시 안 해도 돼요.
