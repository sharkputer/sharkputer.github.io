# 글 규칙 검사(빌드할 때 경고만 내고 멈추지는 않아요). 사용자 결정 2026-12-18:
#   - 모든 글 첫머리에 글 구조 안내(guide:)와 버전 이력(history:)을 둬요.
#   - 모든 시리즈는 0편(series_order: 0)이 있어요.
#   - 시리즈 글은 4안 틀(format: story)로 써요(결정 2026-12-27. 그 전에는 3안 steps).
#   - 비유 그림의 글자와 그림 설명(cap)은 손글씨 글꼴에 있는 글자여야 해요(2026-12-29). 빠졌으면 tools/art/font.py를 돌려요.
# 빠진 게 있으면 빌드 출력에 "글 규칙:"으로 시작하는 줄이 나와요.

Jekyll::Hooks.register :site, :post_read do |site|
  posts = site.posts.docs
  posts.each do |post|
    name = File.basename(post.path)
    Jekyll.logger.warn "글 규칙:", "#{name}에 guide:(글 구조 안내)가 없어요" if post.data["guide"].to_s.strip.empty?
    hist = post.data["history"]
    Jekyll.logger.warn "글 규칙:", "#{name}에 history:(버전 이력)가 없어요" unless hist.is_a?(Array) && !hist.empty?
    if post.data["series"] && post.data["format"] != "story"
      Jekyll.logger.warn "글 규칙:", "#{name}에 format: story(이야기 + 원리 그림)가 없어요"
    end
  end

  hand = File.expand_path("../tools/art/hand.txt", site.source)
  if File.exist?(hand)
    have = File.read(hand, encoding: "UTF-8").chars
    need = posts.flat_map { |p| p.content.scan(/include art\.html [^%]*?cap="([^"]*)"/).flatten } +
           Dir[File.join(site.source, "_includes/art/**/*.svg")].flat_map { |f| File.read(f, encoding: "UTF-8").scan(%r{<text[^>]*>([^<]*)</text>}).flatten.map { |t| t.gsub(/&\w+;/, "") } }
    lost = need.join.chars.uniq - have
    Jekyll.logger.warn "글 규칙:", "손글씨 글꼴에 없는 글자 #{lost.join}: tools/art/font.py를 돌려 주세요" unless lost.empty?
  end

  Array(site.data["series"]).each do |s|
    next if s["soon"]
    sposts = posts.select { |p| p.data["series"] == s["id"] }
    next if sposts.empty?
    unless sposts.any? { |p| p.data["series_order"].to_i.zero? && !p.data["series_order"].nil? }
      Jekyll.logger.warn "글 규칙:", "시리즈 #{s['id']}에 0편(series_order: 0)이 없어요"
    end
  end
end
