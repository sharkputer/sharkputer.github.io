# frozen_string_literal: true

source "https://rubygems.org"

# 2026-12-10: Chirpy 테마를 떼고 자체 레이아웃(디자인 D)으로 바꿨어요.
# 테마 대신 Jekyll과 공식 플러그인만 써요(검색 태그·사이트맵·카테고리/태그 페이지).
gem "jekyll", "~> 4.4"

group :jekyll_plugins do
  gem "jekyll-seo-tag", "~> 2.9"
  gem "jekyll-sitemap", "~> 1.4"
  gem "jekyll-archives", "~> 2.3"
end

gem "html-proofer", "~> 5.0", group: :test

platforms :windows, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

gem "wdm", "~> 0.2.0", :platforms => [:windows]
