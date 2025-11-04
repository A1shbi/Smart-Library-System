package com.smartlibrary.backend.service;

import com.smartlibrary.backend.model.Book;
import com.smartlibrary.backend.model.User;
import com.smartlibrary.backend.repository.BookRepository;
import com.smartlibrary.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class BookService {

    private final BookRepository bookRepository;
    private final UserRepository userRepository;

    public BookService(BookRepository bookRepository, UserRepository userRepository) {
        this.bookRepository = bookRepository;
        this.userRepository = userRepository;
    }

    // Барлық кітаптар
    public List<Book> getAll() {
        return bookRepository.findAll();
    }

    // Кітап қосу
    public Book add(Book book) {
        return bookRepository.save(book);
    }

    // ID арқылы табу
    public Optional<Book> findById(String id) {
        return bookRepository.findById(id);
    }

    // Сақтау
    public Book save(Book b) {
        return bookRepository.save(b);
    }

    // Кітапты алу (borrow)
    public boolean borrowBook(String bookId, String userId) {
        Optional<Book> ob = bookRepository.findById(bookId);
        Optional<User> ou = userRepository.findById(userId);

        if (ob.isEmpty() || ou.isEmpty()) return false;

        Book book = ob.get();
        User user = ou.get();

        if (!book.isAvailable()) return false;

        LocalDate borrow = LocalDate.now();
        LocalDate ret = borrow.plusDays(30);

        book.setAvailable(false);
        book.setBorrowedBy(user.getId());
        book.setBorrowedDate(borrow.toString());
        book.setReturnDate(ret.toString());
        bookRepository.save(book);

        user.getBorrowedBooks().add(book.getId());
        userRepository.save(user);

        return true;
    }

    // Кітапты қайтару (return)
    public boolean returnBook(String bookId, String userId) {
        Optional<Book> ob = bookRepository.findById(bookId);
        Optional<User> ou = userRepository.findById(userId);

        if (ob.isEmpty() || ou.isEmpty()) return false;

        Book book = ob.get();
        User user = ou.get();

        book.setAvailable(true);
        book.setBorrowedBy(null);
        book.setBorrowedDate(null);
        book.setReturnDate(null);
        bookRepository.save(book);

        user.getBorrowedBooks().remove(book.getId());
        userRepository.save(user);

        return true;
    }

    // Кітапты ұзарту (extend)
    public boolean extendBook(String bookId, String userId) {
        Optional<Book> ob = bookRepository.findById(bookId);
        Optional<User> ou = userRepository.findById(userId);

        if (ob.isEmpty() || ou.isEmpty()) return false;

        Book book = ob.get();
        User user = ou.get();

        if (!user.getId().equals(book.getBorrowedBy())) return false;

        LocalDate currentReturn = LocalDate.parse(book.getReturnDate());
        LocalDate newReturn = currentReturn.plusDays(30);
        book.setReturnDate(newReturn.toString());
        bookRepository.save(book);

        return true;
    }

    public void deleteBook(String id) {
    bookRepository.deleteById(id);

    }

}
