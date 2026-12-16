ServerEvents.recipes(event=>{

    function sawmillRecipeTag(output,outputAmount,input,inputAmount)
    {
        if(inputAmount==undefined)
            inputAmount=1

        event.custom({
            "type": "sawmill:woodcutting",
                "count": outputAmount,
                "ingredient_count": inputAmount,
                "ingredient": {
                    "tag": input 
                },
                "result": output
        })
    }

    function sawmillRecipe(output,outputAmount,input,inputAmount)
    {
        if(inputAmount==undefined)
            inputAmount=1

        event.custom({
            "type": "sawmill:woodcutting",
                "count": outputAmount,
                "ingredient_count": inputAmount,
                "ingredient": {
                    "item": input 
                },
                "result": output
        })
    }

    sawmillRecipeTag("druidic_quest_core:stacked_planks",3,
        "minecraft:logs")

    sawmillRecipeTag("druidic_quest_core:polished_planks",3,
        "minecraft:logs")
    
    sawmillRecipeTag("druidic_quest_core:packed_planks",1,
        "minecraft:logs",2)

    sawmillRecipeTag("druidic_quest_core:stacked_planks",1,
        "minecraft:planks")

    sawmillRecipeTag("druidic_quest_core:polished_planks",1,
        "minecraft:planks")
    
    sawmillRecipeTag("druidic_quest_core:packed_planks",1,
        "minecraft:planks",6)

    sawmillRecipeTag("wizards_reborn:arcane_wood_branch",2,
        "wizards_reborn:arcane_wood_planks"
    )

    sawmillRecipeTag("wizards_reborn:arcane_wood_branch",6,
        "wizards_reborn:arcane_wood_logs"
    )

    sawmillRecipeTag("botania:livingwood_twig",2,
        "botania:livingwood_planks"
    )

    sawmillRecipeTag("botania:livingwood_twig",6,
        "botania:livingwood_logs"
    )

    sawmillRecipeTag("naturesaura:ancient_stick",2,
        "naturesaura:ancient_planks"
    )

    sawmillRecipeTag("naturesaura:ancient_stick",6,
        "naturesaura:ancient_logs"
    )
    

})