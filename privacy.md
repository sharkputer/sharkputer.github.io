---
layout: page
title: 개인정보처리방침
description: 이 블로그가 남기는 것과, 함께 쓰는 서비스가 저장하는 것을 적어 두었어요.
permalink: /privacy/
---

이 블로그에는 회원 가입이 없어요. 이름이나 이메일 같은 정보를 따로 받지 않아요.

## 내 브라우저에만 저장되는 것

- 밝은 화면과 어두운 화면 중 무엇을 골랐는지
- 글 안내, 더 알아보기, 그림 설명을 펼쳐 두었는지

다음에 왔을 때 같은 모습으로 보여 주려고 저장해요. 브라우저에서 이 사이트의 쿠키와 사이트 데이터를 지우면 함께 사라져요.

{% if site.counter.goatcounter != '' %}
## 조회수

글을 몇 번 읽었는지 [GoatCounter](https://www.goatcounter.com)로 세요. 어느 글을 봤는지, 어디서 들어왔는지, 어느 지역인지, 브라우저·운영체제·언어·화면 너비가 무엇인지를 숫자로만 모아요. 누가 봤는지는 알 수 없어요.

- 쿠키를 쓰지 않고, IP 주소를 저장하지 않아요. 같은 사람이 다시 본 것을 한 번으로 세려고 IP 주소와 브라우저 정보를 최대 8시간 동안 메모리에만 두었다가 지워요.
- 자세한 내용은 [GoatCounter 개인정보 안내](https://www.goatcounter.com/help/privacy)(영어)에 있어요.
{% endif %}
{% if site.comments.category_id != '' %}
## 댓글

댓글은 [giscus](https://giscus.app/ko)로 보여 주고, 내용은 GitHub Discussions에 저장돼요.

- 댓글을 쓰려면 GitHub로 로그인해요. 쓴 글과 GitHub 이름, 프로필 사진은 누구나 볼 수 있어요.
- 로그인하면 다음에 또 로그인하지 않게, giscus가 로그인 표시를 이 브라우저에 저장해요.
- 내가 쓴 댓글은 [GitHub](https://github.com/{{ site.comments.repo }}/discussions)에서 고치거나 지울 수 있어요.
- 자세한 내용은 [giscus 개인정보처리방침](https://github.com/giscus/giscus/blob/main/PRIVACY-POLICY.md)(영어)에 있어요.
{% endif %}
{% if site.ads.client != '' %}
## 광고와 쿠키

이 블로그는 Google 애드센스 광고를 써요.

- Google을 비롯한 다른 회사의 광고 서비스는 쿠키를 써서, 이 블로그나 다른 사이트를 방문한 기록을 바탕으로 광고를 보여 줄 수 있어요.
- 맞춤 광고를 원하지 않으면 [Google 광고 설정](https://adssettings.google.com)에서 끌 수 있어요.
- 다른 회사의 맞춤 광고 쿠키는 [aboutads.info](https://www.aboutads.info)에서 거부하는 방법을 볼 수 있어요.
- Google이 이 정보를 어떻게 쓰는지는 [Google 파트너 사이트의 정보 사용 안내](https://policies.google.com/technologies/partner-sites?hl=ko)에 있어요.
{% endif %}

## 페이지를 보여 줄 때 쓰는 서비스

페이지를 열면 아래 서비스에 접속 기록(IP 주소 등)이 남을 수 있어요.

- GitHub Pages: 이 블로그가 올라가 있는 곳이에요. [GitHub 개인정보처리방침](https://docs.github.com/ko/site-policy/privacy-policies/github-general-privacy-statement)
- Google Fonts와 jsDelivr: 글꼴을 가져오는 곳이에요.

## 문의

궁금한 점은 [GitHub](https://github.com/sharkputer)로 알려 주세요. 내용이 바뀌면 이 페이지를 고쳐요.
