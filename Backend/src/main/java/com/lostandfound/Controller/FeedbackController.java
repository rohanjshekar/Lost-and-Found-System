package com.lostandfound.Controller;
import com.lostandfound.Entity.Feedback;
import com.lostandfound.Repository.FeedbackRepo;
import com.lostandfound.Services.CleanSentance;
import com.lostandfound.Services.PosNeg;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin("*")
@RestController
public class FeedbackController {


    @Autowired
    private CleanSentance cleanSentance;

    @Autowired
    private PosNeg posNeg;

    @Autowired
    private FeedbackRepo feedbackRepo;

    @PostMapping("/AddFeedback")
    public String saveComments(@RequestBody Feedback obj) {

            if(feedbackRepo.existsByEmail(obj.getEmail())){
                throw new RuntimeException("Feedback already posted");
            }


        String result;
        // NLPmethod logic
        String processedComments = NLPmethod(obj.getFeedback().toLowerCase());
        Map<String, String> negativeWords = NLPmethodNegativemethod();
        Map<String, String> positiveWords = NLPmethodPositiveemethod();

        float ntotalstars = calculateTotalStars(processedComments, negativeWords);
        float ptotalstars = calculateTotalStars(processedComments, positiveWords);

        // Save the comments and return the result
        result = postCommentsToDatabase(obj.getFeedback(), obj.getEmail(), ntotalstars, ptotalstars);

        return result;
    }

    private String NLPmethod(String sentence) {
        String articles = cleanSentance.removeArticles(sentence);
        String pronouns = cleanSentance.removePronouns(articles);
        String prepositions = cleanSentance.removePrepositions(pronouns);
        String conjunction = cleanSentance.removeConjunctions(prepositions);
        return conjunction;
    }

    private Map<String, String> NLPmethodNegativemethod() {
        var hneg = posNeg.negativemethod();
        return hneg;
    }

    private Map<String, String> NLPmethodPositiveemethod() {
        var hpos = posNeg.positiveemethod();
        return hpos;
    }

    private float calculateTotalStars(String comments, Map<String, String> words) {
        float wordCount = 0;
        float count = 0;

        for (Map.Entry<String, String> entry : words.entrySet()) {
            String key = entry.getKey();
            int value = Integer.parseInt(entry.getValue());

            if (comments.contains(key)) {
                wordCount += 1;
                count += value;
            }
        }

        float totalStars = count / wordCount;
        if (Float.isNaN(totalStars))
            totalStars = 0;

        return totalStars;
    }

    private String postCommentsToDatabase(String comments, String email, float ntotalstars, float ptotalstars) {
        float rating = 0;
       if( ptotalstars==0 && ntotalstars>0 )
       {
           rating = ntotalstars;

       }
       else if(ntotalstars==0 && ptotalstars>0)
       {
           rating = ptotalstars;
       }
       else {
            rating = (ntotalstars + ptotalstars) / 2;
        }
        Feedback feedback   = new Feedback();
        feedback.setFeedback(comments);
        feedback.setEmail(email);
        feedback.setRating(rating);
        feedbackRepo.save(feedback);
        return "Feedback posted successfully";
    }

    @GetMapping("/GetFeedback")
    public ResponseEntity<?> getFeedback (){
        return new ResponseEntity<>(feedbackRepo.findAll(), HttpStatus.OK);
    }
}
