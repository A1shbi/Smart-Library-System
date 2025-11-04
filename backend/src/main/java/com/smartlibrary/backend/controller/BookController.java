package com.smartlibrary.backend.controller;

import com.smartlibrary.backend.model.Book;
import com.smartlibrary.backend.service.BookService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "http://localhost:5173")
public class BookController {

    private final BookService service;

    public BookController(BookService service) {
        this.service = service;
    }

    // 🔹 Барлық кітаптарды алу
    @GetMapping
    public List<Book> all() {
        return service.getAll();
    }

    // 🔹 Бір кітапты алу
    @GetMapping("/{id}")
    public ResponseEntity<Book> get(@PathVariable String id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // 🔹 Кітап қосу (суретпен бірге)
    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<Book> addBook(
            @RequestPart("book") Book book,
            @RequestPart(value = "cover", required = false) MultipartFile file
    ) {
        try {
            if (file != null && !file.isEmpty()) {
                String uploadDir = "uploads/";
                Files.createDirectories(Paths.get(uploadDir));

                String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
                Path filePath = Paths.get(uploadDir, filename);
                Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

                // 📘 Сурет URL орнату
                book.setCover("/uploads/" + filename);
            }

            Book saved = service.add(book);
            return ResponseEntity.ok(saved);

        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }

    // 🔹 Кітапты алу (borrow)
    @PostMapping("/{id}/borrow/{userId}")
    public ResponseEntity<String> borrow(@PathVariable String id, @PathVariable String userId) {
        boolean ok = service.borrowBook(id, userId);
        if (ok) return ResponseEntity.ok("borrowed");
        return ResponseEntity.badRequest().body("cannot borrow");
    }

    // 🔹 Кітапты қайтару (return)
    @PostMapping("/{id}/return/{userId}")
    public ResponseEntity<String> returnBook(@PathVariable String id, @PathVariable String userId) {
        boolean ok = service.returnBook(id, userId);
        if (ok) return ResponseEntity.ok("returned");
        return ResponseEntity.badRequest().body("cannot return");
    }

    // 🔹 Кітапты ұзарту (extend)
    @PostMapping("/{id}/extend/{userId}")
    public ResponseEntity<String> extend(@PathVariable String id, @PathVariable String userId) {
        boolean ok = service.extendBook(id, userId);
        if (ok) return ResponseEntity.ok("extended");
        return ResponseEntity.badRequest().body("cannot extend");
    }

    // 🔹 Кітапты жою
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteBook(@PathVariable String id) {
        service.findById(id).ifPresent(book -> service.deleteBook(id));
        return ResponseEntity.ok("deleted");
    }
}
