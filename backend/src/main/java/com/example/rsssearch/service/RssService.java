package com.example.rsssearch.service;

import com.example.rsssearch.model.Article;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class RssService {

    public List<Article> searchArticles(String keyword, String country) {
        List<Article> articles = new ArrayList<>();

        // Default to global/US if no country is specified
        String hl = "en-US";
        String gl = "US";
        String ceid = "US:en";

        if (country != null && !country.isEmpty()) {
            switch (country.toLowerCase()) {
                case "in":
                    hl = "en-IN";
                    gl = "IN";
                    ceid = "IN:en";
                    break;
                case "gb":
                    hl = "en-GB";
                    gl = "GB";
                    ceid = "GB:en";
                    break;
                case "au":
                    hl = "en-AU";
                    gl = "AU";
                    ceid = "AU:en";
                    break;
                case "ca":
                    hl = "en-CA";
                    gl = "CA";
                    ceid = "CA:en";
                    break;
                default:
                    // Keep defaults
            }
        }

        String searchKeyword = (keyword == null || keyword.isEmpty()) ? "technology" : keyword;
        String rssUrl = String.format("https://news.google.com/rss/search?q=%s&hl=%s&gl=%s&ceid=%s",
                searchKeyword, hl, gl, ceid);

        System.out.println("Fetching RSS Feed: " + rssUrl);

        try {
            // Fetch and parse the XML
            Document doc = Jsoup.connect(rssUrl).get();
            Elements items = doc.select("item");

            for (Element item : items) {
                Article article = new Article();
                article.setTitle(item.select("title").text());
                article.setLink(item.select("link").text());
                article.setPubDate(item.select("pubDate").text());
                article.setSource(item.select("source").text());

                // Strip all HTML tags from the description to ensure clean text
                String rawDescription = item.select("description").text();
                article.setDescription(Jsoup.parse(rawDescription).text());

                // Google News RSS doesn't give a direct image URL in a standard way,
                // but we can try to find it or use a placeholder in the frontend.
                // Some feed extensions might have it, but for now we'll rely on frontend
                // placeholders.

                articles.add(article);

                // Limit results to 20 for better performance
                if (articles.size() >= 20)
                    break;
            }
        } catch (Exception e) {
            System.err.println("Error fetching news: " + e.getMessage());
            e.printStackTrace();
        }

        return articles;
    }
}
