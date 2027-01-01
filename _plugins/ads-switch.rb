# frozen_string_literal: true

# 광고·조회수·댓글의 스위치. _config.yml의 값이 비어 있으면 그 기능은 공개본에 나가지 않아요.
# 개인정보처리방침은 셋 중 하나라도 켜져 있을 때만 만들고, ads.txt는 광고가 켜져 있을 때만 만들어요.
Jekyll::Hooks.register :site, :post_read do |site|
  ads = site.config.dig('ads', 'client').to_s
  counter = site.config.dig('counter', 'goatcounter').to_s
  comments = site.config.dig('comments', 'category_id').to_s
  raise "ads.client는 ca-pub-숫자 16자리여야 해요: #{ads}" unless ads.empty? || ads.match?(/\Aca-pub-\d{16}\z/)
  raise "counter.goatcounter에는 주소 앞 이름만 적어요: #{counter}" unless counter.empty? || counter.match?(/\A[a-z0-9][a-z0-9-]*\z/)
  raise "comments.category_id는 DIC_로 시작해요: #{comments}" unless comments.empty? || comments.match?(/\ADIC_[\w-]+\z/)

  off = []
  off << '/ads.txt' if ads.empty?
  off << '/privacy/' if ads.empty? && counter.empty? && comments.empty?
  site.pages.reject! { |page| off.include?(page.url) }
end
