require 'cgi'
require 'liquid'

module Jekyll
  module PublicationFilters
    # Match whole author names, never a substring such as "Lei Ren" in "Xiaolei Ren".
    def publications_by_member(publications, name, aliases = [])
      names = ([name] + Array(aliases)).map { |value| normalize_author(value) }
      Array(publications).select do |publication|
        authors = publication['authors']
        authors = authors.split(/,|;|\band\b/) if authors.is_a?(String)
        Array(authors).any? { |author| names.include?(normalize_author(author)) }
      end.sort_by { |publication| [publication['year'].to_i, publication['date'].to_s] }.reverse
    end

    # Format author list as HTML with the current member's name highlighted.
    def format_authors_for_member(authors, name, aliases = [])
      target_names = ([name] + Array(aliases)).map { |value| normalize_author(value) }
      list = authors.is_a?(String) ? authors.split(/,|;|\band\b/).map(&:strip) : Array(authors)
      list.map do |author|
        escaped = CGI.escapeHTML(author.to_s)
        if target_names.include?(normalize_author(author))
          "<strong class=\"member-self-author\">#{escaped}</strong>"
        else
          escaped
        end
      end.join(', ')
    end

    private

    def normalize_author(value)
      value.to_s.sub(/\s+\d{4}\z/, '').strip.downcase.gsub(/\s+/, ' ')
    end
  end
end

Liquid::Template.register_filter(Jekyll::PublicationFilters)
