# frozen_string_literal: true

# _config.yml의 ads.client(애드센스 게시자 ID)가 비어 있으면 ads.txt와 개인정보처리방침을 만들지 않아요.
Jekyll::Hooks.register :site, :post_read do |site|
  id = site.config.dig('ads', 'client').to_s
  raise "ads.client는 ca-pub-숫자 16자리여야 해요: #{id}" unless id.empty? || id.match?(/\Aca-pub-\d{16}\z/)

  site.pages.reject! { |page| ['/ads.txt', '/privacy/'].include?(page.url) } if id.empty?
end
