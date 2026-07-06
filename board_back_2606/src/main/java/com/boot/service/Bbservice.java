package com.boot.service;

import java.util.ArrayList;
import java.util.HashMap;

import com.boot.dto.BbDTO;

public interface Bbservice {
	public ArrayList<BbDTO> list();
//	public void write(HashMap<String, String> param);
//	public BbDTO contentView(HashMap<String, String> param);
//	public void modify(HashMap<String, String> param);
//	public void delete(HashMap<String, String> param);
	public int write(BbDTO board); 
	public BbDTO contentView(int boardNo);
	public int modify(BbDTO board);
	public int delete(int boardNo);
	
}
