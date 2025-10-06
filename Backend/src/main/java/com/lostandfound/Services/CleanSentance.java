package com.lostandfound.Services;


import org.springframework.stereotype.Service;

@Service
public class CleanSentance {
    private String[] articles;
    private String[] prepositions;
    private String[] conjunctions;
    private String[] pronouns;

    public CleanSentance() {

        articles = new String[] { "an ", " the ","the ","this ","am " };
        prepositions = new String[] { " aboard ", " about ", " across ", " after ", " against ", " along ", " amid ", " among ", " anti ", " around ", " as ", " at ", " before ", " behind ", " below ", " beneath ", " beside ", " besides ", " between ", " beyond ", " by ", " concerning ", " considering ", " despite ", " down ", " during ", " except ", " excepting ", " excluding ", " following ", " from ", " for ", " in ", " inside ", " into ", " like ", " minus ", " near ", " of ", " off ", " on ", " onto ", " opposite ", " outside ", " over ", " past ", " per ", " plus ", " regarding ", " round ", " save ", " since ", " than ", " through ", " to ", " toward ", " towards ", " under ", " underneath ", " unlike ", " until ", " up ", " upon ", " versus ", " via ", " with ", " within ", " without ", " the ", " is ", " than " };
        conjunctions = new String[] { " and ", " that ", " but "," are ", " or ", " as ", " if ", " when ", " than ", " because ", " while ", " where ", " after ", " so ", " though ", " since ", " until ", " whether ", " before ", " although ", " nor ", " like ", " once ", " unless ", " now ", " except ", " also ", " be ", " it " };
        pronouns = new String[] { "i ", "me ", "it ", "we ","ours ","their ","there " };
    }

    public String removeArticles(String query) {
        for (String s : articles) {
            query = query.replaceAll("\\b" + s + "\\b", " ");
        }
        return query.trim();
    }

    public String removePrepositions(String query) {
        for (String s : prepositions) {
            query = query.replaceAll("\\b" + s + "\\b", " ");
        }
        return query.trim();
    }

    public String removeConjunctions(String query) {
        for (String s : conjunctions) {
            query = query.replaceAll("\\b" + s + "\\b", " ");
        }
        return query.trim();
    }

    public String removePronouns(String query) {
        for (String s : pronouns) {
            query = query.replaceAll("\\b" + s + "\\b", " ");
        }
        return query.trim();
    }

}
