package com.lostandfound.Services;
import org.springframework.stereotype.Service;
import org.springframework.util.ResourceUtils;
import java.io.*;
import java.util.HashMap;
import java.util.Map;


@Service
public class PosNeg {

    private Map<String, String> hp = new HashMap<>();
    private Map<String, String> hn = new HashMap<>();

    public Map<String, String> negativemethod() {
        try {
            File file = ResourceUtils.getFile("D:\\ML Projects\\Lost & Found\\Backend\\src\\main\\resources\\n.txt");
            FileInputStream fs = new FileInputStream(file);
            BufferedReader br = new BufferedReader(new InputStreamReader(fs));
            String line;
            while ((line = br.readLine()) != null) {
                String[] val = line.split(",");
                hn.put(val[0], val[1]);
            }
            br.close();
        } catch (IOException e) {
            e.printStackTrace();
        }
        return hn;
    }

    public Map<String, String> positiveemethod() {
        try {
            File file = ResourceUtils.getFile("D:\\ML Projects\\Lost & Found\\Backend\\src\\main\\resources\\P.txt");
            FileInputStream fs = new FileInputStream(file);
            BufferedReader br = new BufferedReader(new InputStreamReader(fs));
            String line;
            while ((line = br.readLine()) != null) {
                String[] val = line.split(",");
                hp.put(val[0], val[1]);
            }
            br.close();
        } catch (IOException e) {
            e.printStackTrace();
        }
        return hp;
    }
}

