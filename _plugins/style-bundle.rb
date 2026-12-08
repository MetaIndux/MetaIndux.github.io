require 'jekyll'

module Jekyll
  # Concatenates all compiled _styles/*.css files into a single _styles/bundle.css
  # in the exact same order as the template's original multi-link loop, cutting
  # 46 render-blocking HTTP requests per page down to 1 without altering cascade order.
  Jekyll::Hooks.register(:site, :post_write, priority: :normal) do |site|
    styles_dir = File.join(site.dest, '_styles')
    next unless File.directory?(styles_dir)

    ordered_paths = []

    site.pages.each do |page|
      next unless page.url.include?('/_styles/')
      next if page.url.include?('.map') || page.url.end_with?('/bundle.css')

      css_rel = page.path.sub(/\.scss\z/, '.css')
      full = File.join(site.dest, css_rel)
      ordered_paths << full if File.file?(full)
    end

    site.static_files.each do |file|
      next unless file.relative_path.include?('/_styles/') && file.relative_path.end_with?('.css')
      next if file.relative_path.end_with?('/bundle.css')

      full = file.destination(site.dest)
      ordered_paths << full if File.file?(full)
    end

    bundle_content = ordered_paths.uniq.map do |path|
      "/* === #{File.basename(path)} === */\n" + File.read(path, encoding: 'UTF-8')
    end.join("\n\n")

    File.write(File.join(styles_dir, 'bundle.css'), bundle_content, mode: 'w:UTF-8')
  end
end
