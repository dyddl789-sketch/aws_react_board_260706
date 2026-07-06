package com.boot.service;

import java.util.ArrayList;
import java.util.HashMap;

import org.apache.ibatis.session.SqlSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.boot.dao.BbDAO;
import com.boot.dto.BbDTO;

@Service
public class BbserviceImpl implements Bbservice{
	@Autowired
	private SqlSession sqlSession;

	@Override
	public ArrayList<BbDTO> list() {
		BbDAO dao = sqlSession.getMapper(BbDAO.class);
		ArrayList<BbDTO> list = dao.list();
		
		return list;
	}

//	@Override
//	public void write(HashMap<String, String> param) {
//		BbDAO dao = sqlSession.getMapper(BbDAO.class);
//		dao.write(param);
//	}
	@Override
	public int write(BbDTO board) {
		BbDAO dao = sqlSession.getMapper(BbDAO.class);
		return dao.write(board);
	}

//	@Override
//	public BbDTO contentView(HashMap<String, String> param) {
//		BbDAO dao = sqlSession.getMapper(BbDAO.class);
//		BbDTO dto = dao.contentView(param);
//		
//		return dto;
//	}
	@Override
	public BbDTO contentView(int boardNo) {
		BbDAO dao = sqlSession.getMapper(BbDAO.class);
		BbDTO dto = dao.contentView(boardNo);
		
		return dto;
	}

//	@Override
//	public void modify(HashMap<String, String> param) {
//		BbDAO dao = sqlSession.getMapper(BbDAO.class);
//		dao.modify(param);
//	}
	@Override
	public int modify(BbDTO board) {
		BbDAO dao = sqlSession.getMapper(BbDAO.class);
		return dao.modify(board);
	}

//	@Override
//	public void delete(HashMap<String, String> param) {
//		BbDAO dao = sqlSession.getMapper(BbDAO.class);
//		dao.delete(param);
//	}
	@Override
	public int delete(int boardNo) {
		BbDAO dao = sqlSession.getMapper(BbDAO.class);
		return dao.delete(boardNo);
	}
}
