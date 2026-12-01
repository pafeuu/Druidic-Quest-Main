// priority: 99
LootJS.modifiers(event=>{

    event.addLootTableModifier("irons_spellbooks:chests/generic_magic_treasure")
    .removeLoot(Ingredient.all)
    .addWeightedLoot([2,3],[
        Item.of("kubejs:infused_diamond").withChance(10),
        Item.of("kubejs:infused_amethyst").withChance(10),
        Item.of("kubejs:infused_emerald").withChance(10),
        Item.of("minecraft:diamond").withChance(10),
        LootEntry.of("minecraft:air").withWeight(40)
    ])
    .addWeightedLoot([1],[
        Item.of("kubejs:silver_helmet").withChance(10),
        Item.of("kubejs:silver_chestplate").withChance(10),
        Item.of("kubejs:silver_leggings").withChance(10),
        Item.of("kubejs:silver_boots").withChance(10),
        LootEntry.of("minecraft:air").withWeight(20)
    ])
    .addWeightedLoot([3,5],[
        Item.of("minecraft:golden_apple").withChance(10),
        Item.of("minecraft:enchanted_golden_apple").withChance(3),
        Item.of("arsdelight:source_berry_tea").withChance(30),
        Item.of("arsdelight:source_berry_cookie").withChance(30),
        Item.of("arsdelight:source_berry_cupcake").withChance(30)
    ])
    .addWeightedLoot([1],[
        Item.of("irons_spellbooks:scroll").withChance(10),
        Item.of("irons_spellbooks:uncommon_ink").withChance(20),
        Item.of("irons_spellbooks:arcane_essence",2).withChance(30)
    ])
    .functions("irons_spellbooks:scroll", (f) => {
        f.customFunction({
            function: "irons_spellbooks:randomize_spell",
            quality: {
                min: 0.0,
                max: 0.0,
            },
        });
    })
    .randomChance(0.2)
    .addLoot(Item.of("kubejs:enchanting_rune_of_mana"))

    event.addLootTableModifier("irons_spellbooks:chests/filler_storage_loot")
    .removeLoot(Ingredient.all)
    .addWeightedLoot([2,5],[
        Item.of("minecraft:string",2).withChance(10),
        Item.of("minecraft:coal",2).withChance(20),
        Item.of("farmersdelight:straw").withChance(10),
        Item.of("minecraft:wheat",3).withChance(10)
    ])
    
})