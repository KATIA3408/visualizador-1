package com.jsonviewer;

import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/api/fetch")
public class JsonViewerServlet extends HttpServlet {
    
    private GitHubApiService githubService = new GitHubApiService();
    
    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {
        
        resp.setContentType("application/json");
        resp.setCharacterEncoding("UTF-8");
        PrintWriter out = resp.getWriter();
        
        String url = req.getParameter("url");
        
        try {
            String rawJson = githubService.fetchJsonFromUrl(url);
            String formattedJson = githubService.formatJson(rawJson);
            
            out.print("{\"success\": true, \"data\": " + 
                     org.json.JSONObject.quote(formattedJson) + "}");
        } catch (Exception e) {
            out.print("{\"success\": false, \"error\": \"" + 
                     e.getMessage().replace("\"", "\\\"") + "\"}");
        }
    }
}