package com.example.rsssearch.controller;

import com.example.rsssearch.model.Article;
import com.example.rsssearch.service.RssService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // For development and simple hosting
public class RssController {

    private final RssService rssService;

    public RssController(RssService rssService) {
        this.rssService = rssService;
    }

    @GetMapping("/search")
    public ResponseEntity<List<Article>> search(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String country) {

        return ResponseEntity.ok(rssService.searchArticles(q, country));
    }
}
