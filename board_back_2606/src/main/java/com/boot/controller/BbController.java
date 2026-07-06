package com.boot.controller;

import java.util.ArrayList;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.boot.dto.BbDTO;
import com.boot.service.Bbservice;

import lombok.extern.slf4j.Slf4j;

//@Controller
@RestController
@Slf4j
@RequestMapping("/boards")
public class BbController {
	@Autowired
	private Bbservice service;
	
//	@RequestMapping("/list")
//	public String list(Model model) {
//		log.info("@# list()");
//		
//		ArrayList<BbDTO> list = service.list();
//		model.addAttribute("list", list);
//		
//		return "list";
//	}
	
	@GetMapping()
	public ResponseEntity<?> getAll() {
		log.info("[GET] - /boards - 게시글 목록");
		
		try {
			ArrayList<BbDTO> boardList = service.list();
			if (boardList == null) {
				log.info("조회된 게시글 없음");
			} else {
				log.info("게시글 수 : "+ boardList.size());
			}
			return new ResponseEntity<>(boardList ,HttpStatus.OK);
		} catch (Exception e) {
			log.error(null, e);
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	
	@RequestMapping("/write_view")
	public String write_view() {
		log.info("@# write_view()");
		
		return "write_view";
	}
	
//	@RequestMapping("/write")
//	public String write(@RequestParam HashMap<String, String> param, Model model) {
//		log.info("@# write()");
//		
//		service.write(param);
//		
//		return "redirect:list";
//	}
	
	@PostMapping
//	public ResponseEntity<?> create(BbDTO board) {
	public ResponseEntity<?> create(@RequestBody BbDTO board) {
		log.info("[POST] - /boards - 게시글 등록");
		log.info("board : "+ board.toString());
		
		try {
			int result = service.write(board);
			
			if (result > 0) {
				return new ResponseEntity<>("게시글 등록 완료" ,HttpStatus.CREATED);
			} else {
				return new ResponseEntity<>("게시글 등록 실패" ,HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} catch (Exception e) {
			log.error(null, e);
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

//	@RequestMapping("/content_view")
//	public String content_view(@RequestParam HashMap<String, String> param, Model model) {
//		log.info("@# content_view()");
//		
//		BbDTO dto = service.contentView(param);
//		model.addAttribute("content_view", dto);
//		
//		return "content_view";
//	}
	
	@GetMapping("/{boardNo}")
	public ResponseEntity<?> getOne(@PathVariable int boardNo) {
		log.info("[POST] - /boards"+boardNo+" - 게시글 조회");
		
		try {
			BbDTO board = service.contentView(boardNo);
			
			if (board == null) {
				 board =  new BbDTO();
				 board.setBoardTitle("데이터 없음");
				return new ResponseEntity<>(board ,HttpStatus.NOT_FOUND);
			} else {
				log.info("@# board => "+ board);
				return new ResponseEntity<>(board ,HttpStatus.OK);
			}
		} catch (Exception e) {
			log.error(null, e);
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
//	@RequestMapping("/modify")
//	public String modify(@RequestParam HashMap<String, String> param, Model model) {
//		log.info("@# modify()");
//		
//		service.modify(param);
//		
//		return "redirect:list";
//	}
	
	@PutMapping
	public ResponseEntity<?> update(@RequestBody BbDTO board) {
		log.info("[PUT] - /boards - 게시글 수정");
		log.info("board : "+ board.toString());
		
		try {
			int result = service.modify(board);
			
			if (result > 0) {
				return new ResponseEntity<>("게시글 수정 완료" ,HttpStatus.OK);
			} else {
				return new ResponseEntity<>("게시글 수정 실패" ,HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} catch (Exception e) {
			log.error(null, e);
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	
//	@RequestMapping("/delete")
//	public String delete(@RequestParam HashMap<String, String> param, Model model) {
//		log.info("@# delete()");
//		
//		service.delete(param);
//		
//		return "redirect:list";
//	}
	//오류메세지
	//java.lang.IllegalStateException: Optional int parameter 'boardNo' is present but cannot be translated into a null value due to being declared as a primitive type. Consider declaring it as object wrapper for the corresponding primitive type.
	@DeleteMapping("/{boardNo}")
	public ResponseEntity<?> destroy(@PathVariable("boardNo") int boardNo) {
		log.info("[DELETE] - /boards/"+boardNo+" - 게시글 삭제");
		
		try {
			int result = service.delete(boardNo);
			
			if (result > 0) {
				return new ResponseEntity<>("게시글 삭제 완료" ,HttpStatus.OK);
			} else {
				return new ResponseEntity<>("게시글 삭제 실패" ,HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} catch (Exception e) {
			log.error(null, e);
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
}
