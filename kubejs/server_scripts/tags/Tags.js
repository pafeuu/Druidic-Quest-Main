//priority: 0

ServerEvents.tags("item", (event) => {

  event.add("embersquesting:obtainable", ["alexsmobs:shrimp_fried_rice", "mynethersdelight:plate_of_ghasta_with_cream", "create:chocolate_glazed_berries", "sophisticatedbackpacks:tank_upgrade"])
  event.removeAllTagsFrom(["ancient_aether:highsproot_wood_wall", "ancient_aether:stripped_sakura_log_wall", "ancient_aether:sakura_log_wall", "ancient_aether:stripped_sakura_wood_wall", "ancient_aether:sakura_wood_wall", "ancient_aether:stripped_highsproot_wood_wall", "ancient_aether:stripped_highsproot_log_wall", "ancient_aether:highsproot_log_wall"])

  event.remove("minecraft:stairs", [
    "kubejs:incomplete_arcane_bricks",
    "kubejs:incomplete_soul_core"
  ])
  event.add("quark:stone_tool_materials", "#minecraft:stone_tool_materials")
  event.removeAll('botania:petals')
  event.add("connectiblechains:chain_connectible", [
    "#c:chains",
    "#minecraft:walls",
    "#forge:fences",
    "#quark:posts",
    "quark:gold_bars"
  ])
  event.add("forge:stripped_blocks", ["#forge:stripped_logs", "#forge:stripped_wood"])

  
  event.add("naturesaura_plus:oven_hammer", "druidic_quest_core:arcanist_hammer")
  event.remove("quark:stone_tool_materials", "flint")
  event.add("forge:tools/flint","farmersdelight:flint_knife")
  event.add("forge:tools/iron","farmersdelight:iron_knife")
  event.add("forge:tools/gold","farmersdelight:golden_knife")
  event.add("forge:tools/diamond","farmersdelight:diamond_knife")
  event.add("forge:tools/netherite","farmersdelight:netherite_knife")
  event.add("forge:tools/arcane_gold","wizards_reborn:arcane_gold_knife")

  event.add("forge:stripped_logs", [
    'aether:stripped_skyroot_log',
    'ancient_aether:stripped_highsproot_log',
    'ancient_aether:stripped_sakura_log',
    'deep_aether:stripped_roseroot_log',
    'deep_aether:stripped_yagroot_log',
    'deep_aether:stripped_cruderoot_log',
    'deep_aether:stripped_conberry_log',
    'deep_aether:stripped_sunroot_log',
    'naturesaura:stripped_ancient_log',
    'thermal:stripped_rubberwood_log',
    'botania:glimmering_stripped_livingwood_log',
    'botania:stripped_dreamwood_log',
    'botania:glimmering_stripped_dreamwood_log',
    'botania:stripped_livingwood_log'
  ])

  event.add("forge:stripped_wood", [
    'aether:stripped_skyroot_wood',
    'ancient_aether:stripped_highsproot_wood',
    'ancient_aether:stripped_sakura_wood',
    'deep_aether:stripped_roseroot_wood',
    'deep_aether:stripped_yagroot_wood',
    'deep_aether:stripped_cruderoot_wood',
    'deep_aether:stripped_conberry_wood',
    'deep_aether:stripped_sunroot_wood',
    'naturesaura:stripped_ancient_bark',
    'thermal:stripped_rubberwood_wood',
    'botania:glimmering_stripped_dreamwood',
    'botania:stripped_livingwood',
    'botania:stripped_dreamwood',
    'botania:glimmering_stripped_livingwood'
  ])

  event.remove("curios:head", [
    'twilightforest:knight_phantom_trophy',
    'twilightforest:ur_ghast_trophy',
    'twilightforest:alpha_yeti_trophy',
    'twilightforest:hydra_trophy',
    'twilightforest:minoshroom_trophy',
    'twilightforest:lich_trophy',
    'twilightforest:naga_trophy',
    'umbral_skies:sun_spirit_trophy',
    'umbral_skies:valkyrie_queen_trophy',
    'umbral_skies:slider_trophy',
    'twilightforest:snow_queen_trophy',
    'twilightforest:quest_ram_trophy',
    'twilightforest:moonworm',
    'twilightforest:cicada',
    'twilightforest:firefly'
  ])

  event.add("reliable_requiem:retained_on_death", [
    "twilightforest:phantom_chestplate",
    "twilightforest:phantom_helmet",
    "eccentrictome:tome"
  ])

  event.add("forge:cooked_eggs", "alexsmobs:boiled_emu_egg")

  event.add("forge:ancient_wood", [
    "naturesaura:ancient_bark",
    "naturesaura:ancient_log",
    "naturesaura:stripped_ancient_bark",
    "naturesaura:stripped_ancient_log"
  ])

  event.add("forge:storage_blocks/slime", "#c:storage_blocks/slime");
  event.add("c:storage_blocks/slime", "minecraft:slime_block")
  event.remove("forge:dough", "create:dough");
  event.add("c:rods/wooden", [
    "twigs:twig",
    "minecraft:stick",
    "aether:skyroot_stick",
  ]);
  event.add("c:barrels/wooden", "#forge:barrels/wooden");
  event.add("c:chests/wooden", "#forge:chests/wooden");

  event.add("farmersdelight:offhand_equipment", "#forge:tools/totems");
  event.add("lychee:dispenser_placement", "minecraft:iron_block");
  event.add("aether:treated_as_aether_item", "#forge:tools");
  event.add("aether:treated_as_aether_item", "#forge:armors");
  event.add("supplementaries:cookies", [
    "fruitsdelight:cranberry_cookie",
    "fruitsdelight:persimmon_cookie",
    "fruitsdelight:bayberry_cookie",
    "fruitsdelight:lemon_cookie",
    'arsdelight:source_berry_cookie'
  ]);

  event.add("forge:cactus", [
    "minecraft:cactus",
    "naturesaura:aura_cactus",
  ]);

  event.add("minecraft:smooth_stone", "smooth_stone");

  event.remove("forge:rods/wooden", "naturesaura:ancient_stick");

  event.remove("minecraft:flowers", [
    "farmersdelight:wild_potatoes",
    "farmersdelight:wild_rice",
    "farmersdelight:wild_beetroots",
    "farmersdelight:wild_tomatoes",
    "farmersdelight:wild_onions",
    "farmersdelight:wild_carrots",
    "farmersdelight:wild_cabbages",
    "vintagedelight:wild_oats",
    "vintagedelight:wild_cucumbers",
    "vintagedelight:wild_ghost_peppers",
    "vintagedelight:wild_peanuts",
    "supplementaries:wild_flax"
  ]);


  event.remove("minecraft:small_flowers", [
    "farmersdelight:wild_potatoes",
    "farmersdelight:wild_beetroots",
    "farmersdelight:wild_tomatoes",
    "farmersdelight:wild_onions",
    "farmersdelight:wild_carrots",
    "farmersdelight:wild_cabbages",
    "vintagedelight:wild_oats",
    "vintagedelight:wild_cucumbers",
    "vintagedelight:wild_ghost_peppers",
    "vintagedelight:wild_peanuts",
    "supplementaries:wild_flax"
  ]);

  event.remove("minecraft:tall_flowers", "farmersdelight:wild_rice");

  event.add("c:hidden_from_recipe_viewers", [
    "kubejs:recipe_changed",
    "ftbfiltersystem:smart_filter",
    "kubejs:unstable_ivy_quartz",
  ]);

  event.add("curios:charm", [
    "wizards_reborn:wissen_keychain",
    "wizards_reborn:creative_wissen_keychain",
  ]);
  event.add("curios:necklace", [
    "wizards_reborn:wissen_keychain",
    "wizards_reborn:creative_wissen_keychain",
  ]);

  event.remove("curios:curio", [
    "wizards_reborn:wissen_keychain",
    "wizards_reborn:creative_wissen_keychain",
  ]);

  event.add("c:seeds", [
    'vintagedelight:oat_seeds',
    'minecraft:torchflower_seeds',
    'wizards_reborn:cork_bamboo_seed',
    'wizards_reborn:arcanum_seed',
    'vintagedelight:ghost_pepper_seeds',
    'vintagedelight:cucumber_seeds',
    'fruitsdelight:lemon_seeds',
    'fruitsdelight:hamimelon_seeds',
    'deep_aether:squash_seeds',
    'deep_aether:golden_grass_seeds',
    'wizards_reborn:shiny_clover_seed'
  ])


  let froglights = [
    "minecraft:ochre_froglight",
    "minecraft:verdant_froglight",
    "minecraft:pearlescent_froglight",
  ];

  event.removeAll("aether:planks_crafting");
  event.add("minecraft:planks", [
    "aether:skyroot_planks",
    "ancient_aether:highsproot_planks",
    "deep_aether:roseroot_planks",
    "ancient_aether:sakura_planks",
    "deep_aether:yagroot_planks",
    "deep_aether:cruderoot_planks",
    "deep_aether:conberry_planks",
    "deep_aether:sunroot_planks"
  ]);

  event.add("forge:ingots/andesite_alloy", "create:andesite_alloy");
  event.add("forge:ingots", [
    'irons_spellbooks:arcane_ingot',
    'enigmaticlegacy:evil_ingot',
    'naturesaura:depth_ingot',
    'enigmaticlegacy:etherium_ingot',
    'naturesaura:tainted_gold',
    'naturesaura:sky_ingot',
    'naturesaura:infused_iron'
  ])

  event.removeAll("twilightforest:portal/activator");

  event.add("twilightforest:portal/activator", "kubejs:dimension_ripper");

  event.remove("forge:gems/ruby", "thermal:ruby");
  event.remove("forge:storage_blocks/ruby", "thermal:ruby_block");
  event.remove("forge:storage_blocks/gunpowder", "thermal:gunpowder_block");
  event.remove("curios:head", "immersive_weathering:flower_crown");

  event.add("forge:insect", [
    "alexsmobs:maggot",
    "twilightforest:firefly",
    "twilightforest:cicada",
    "twilightforest:moonworm",
  ]);

  event.add("quark:seed_pouch_holdable", "forge:seeds");
  event.add("quark:seed_pouch_holdable", "minecraft:saplings");

  event.add("forge:storage_blocks/potato", "farmersdelight:potato_crate");
  event.add("forge:gems/zanite", "#aether:gems/zanite");
  event.add("forge:gems/skyjade", "deep_aether:skyjade");
  event.remove("forge:gems/sapphire", "thermal:sapphire");
  event.remove("forge:storage_blocks/sapphire", "thermal:sapphire_block");
  event.add("forge:storage_blocks/sapphire", "kubejs:sapphire_block");

  event.add("forge:ingots/sky", "naturesaura:sky_ingot");
  event.add("forge:ingots/depth", "naturesaura:depth_ingot");
  event.add("forge:ingots/tainted_gold", "naturesaura:tainted_gold");
  event.add("forge:ingots/infused_iron", "naturesaura:infused_iron");
  event.add(
    "forge:storage_blocks/infused_iron",
    "naturesaura:infused_iron_block",
  );
  event.add(
    "forge:storage_blocks/tainted_gold",
    "naturesaura:tainted_gold_block",
  );
  event.add("forge:storage_blocks/sky", "naturesaura:sky_ingot_block");
  event.add("forge:storage_blocks/depth", "naturesaura:depth_ingot_block");

  event.add("forge:ingots/andesite", "create:andesite_alloy");
  event.add("forge:storage_blocks/andesite", "create:andesite_alloy_block");

  event.add("c:music_discs", "#minecraft:music_discs");
  event.add("immersive_weathering:bark", "farmersdelight:tree_bark");
  event.add("immersive_weathering:bark", [
    "arsdelight:flourishing_bark",
    "arsdelight:vexing_bark",
    "arsdelight:cascading_bark",
    "arsdelight:blazing_bark",
  ]);

  froglights.forEach((id) => {
    event.add("forge:froglights", id);
  });


  event.add("forge:flowers/golden", [
    "minecraft:sunflower",
    "minecraft:dandelion",
    "naturesaura:aura_bloom",
    'deep_aether:golden_aspess',
    'deep_aether:enchanted_blossom',
    'deep_aether:golden_flower',
    'botania:yellow_floating_flower',
    'botania:yellow_mystical_flower',
    'botania:yellow_shiny_flower',
    'botania:yellow_double_flower',
    'wizards_reborn:old_dandelion',
    'natures_spirit:begonia',
    'natures_spirit:tiger_lily',
    'natures_spirit:marigold',
    'natures_spirit:yellow_wildflower'
  ]);

  event.add("forge:flowers/lush", [
    'immersive_weathering:azalea_flowers',
    'deep_aether:aerlavender',
    'minecraft:pink_petals',
    'minecraft:pink_tulip',
    'minecraft:peony',
    'wizards_reborn:old_paeonia',
    'minecraft:white_tulip',
    'minecraft:lilac',
    'wizards_reborn:shiny_clover',
    'aether:purple_flower',
    'minecraft:allium',
    'deep_aether:echaisy',
    'deep_aether:radiant_orchid',
    'ancient_aether:elevetia',
    'botania:pink_double_flower',
    'botania:magenta_double_flower',
    'botania:lime_double_flower',
    'botania:purple_mystical_flower',
    'botania:pink_mystical_flower',
    'botania:magenta_mystical_flower',
    'botania:green_double_flower',
    'botania:lime_mystical_flower',
    'botania:green_mystical_flower',
    'botania:lime_floating_flower',
    'botania:green_floating_flower',
    'botania:pink_floating_flower',
    'botania:magenta_floating_flower',
    'botania:lime_shiny_flower',
    'botania:green_shiny_flower',
    'botania:purple_shiny_flower',
    'botania:magenta_shiny_flower',
    'botania:pink_shiny_flower',
    'natures_spirit:dwarf_blossoms',
    'natures_spirit:bleeding_heart',
    'natures_spirit:purple_wildflower',
    'natures_spirit:lavender',
    'natures_spirit:protea',
    'natures_spirit:purple_heather',
    'natures_spirit:foxglove',
    'twigs:azalea_flowers',
    'natures_spirit:anemone',
    'natures_spirit:snapdragon'
  ])

  event.add("forge:flowers/pure", [
    'aether:white_flower',
    'minecraft:open_eyeblossom',
    'wizards_reborn:petals_of_innocence',
    'minecraft:lily_of_the_valley',
    'alexsmobs:acacia_blossom',
    'minecraft:azure_bluet',
    'minecraft:oxeye_daisy',
    'wizards_reborn:old_sunrise_blossom',
    'botania:light_gray_floating_flower',
    'botania:white_floating_flower',
    'botania:white_shiny_flower',
    'botania:light_gray_shiny_flower',
    'botania:light_gray_mystical_flower',
    'botania:light_gray_double_flower',
    'botania:white_mystical_flower',
    'botania:white_double_flower',
    'natures_spirit:protea',
    'natures_spirit:gardenia',
    'natures_spirit:white_heather',
    'natures_spirit:silverbush'
  ])

  event.add("forge:flowers/ebony", [
    'minecraft:allium',
    'aether:purple_flower',
    'minecraft:wither_rose',
    'minecraft:closed_eyeblossom',
    'ancient_aether:elevetia',
    'deep_aether:radiant_orchid',
    'deep_aether:echaisy',
    'botania:brown_double_flower',
    'botania:brown_floating_flower',
    'botania:purple_double_flower',
    'botania:gray_double_flower',
    'botania:black_mystical_flower',
    'botania:black_double_flower',
    'botania:gray_mystical_flower',
    'botania:gray_floating_flower',
    'botania:black_floating_flower',
    'botania:purple_floating_flower',
    'botania:brown_mystical_flower',
    'botania:gray_shiny_flower',
    'botania:black_shiny_flower',
    'botania:brown_shiny_flower',
    'natures_spirit:dwarf_blossoms',
    'natures_spirit:black_iris',
    'natures_spirit:cattail'
  ])

  event.add("forge:flowers/cobalt",
    [
      'minecraft:blue_orchid',
      'minecraft:cornflower',
      'wizards_reborn:old_blue_rose',
      'wizards_reborn:old_moonlight_bloom',
      'deep_aether:iaspove',
      'deep_aether:aether_cattails',
      'ancient_aether:wynd_thistle',
      'ancient_aether:sky_blues',
      'minecraft:pitcher_plant',
      'botania:hydroangeas_motif',
      'botania:cyan_floating_flower',
      'botania:light_blue_floating_flower',
      'botania:blue_floating_flower',
      'botania:light_blue_double_flower',
      'botania:cyan_double_flower',
      'botania:light_blue_mystical_flower',
      'botania:blue_double_flower',
      'botania:cyan_mystical_flower',
      'botania:blue_mystical_flower',
      'botania:cyan_shiny_flower',
      'botania:light_blue_shiny_flower',
      'botania:blue_shiny_flower',
      'natures_spirit:blue_iris',
      'natures_spirit:bluebell',
      'natures_spirit:blue_bulbs'
    ])

  event.add("forge:flowers/crimson", [
    'minecraft:poppy',
    'minecraft:rose_bush',
    'ancient_aether:sunset_rose',
    'deep_aether:sky_tulips',
    'twilightforest:thorn_rose',
    'minecraft:torchflower',
    'minecraft:red_tulip',
    'minecraft:orange_tulip',
    'wizards_reborn:old_rose',
    'botania:red_floating_flower',
    'botania:orange_floating_flower',
    'botania:orange_shiny_flower',
    'botania:red_shiny_flower',
    'botania:orange_mystical_flower',
    'botania:orange_double_flower',
    'botania:red_double_flower',
    'botania:red_mystical_flower',
    'natures_spirit:begonia',
    'natures_spirit:tiger_lily',
    'natures_spirit:marigold',
    'natures_spirit:ruby_blossoms',
    'natures_spirit:red_heather',
    'natures_spirit:carnation',
    'natures_spirit:hibiscus'
  ])

  event.add("c:hidden_from_recipe_viewers", "#forge:tools/skyroot");;
  event.add("c:hidden_from_recipe_viewers", "kubejs:depleted_ruby_block");
  event.add("c:hidden_from_recipe_viewers", "kubejs:unassembled_clock");
  event.add("c:hidden_from_recipe_viewers", "kubejs:unassembled_compass");

  event.add("forge:storage_blocks/cobblestone", "quark:sturdy_stone");

  event.add("druidic_quest:dimensional_tools", [
    "#forge:tools/ironwood",
    "#forge:tools/zanite",
    "#forge:tools/gravitite",
    "#forge:tools/holystone",
    "#forge:tools/skyjade",
    "#forge:tools/steeleaf",
    "#forge:tools/ironwood",
    "#forge:tools/blaze",
    "#forge:tools/netherite",
  ]);

  event.add("mynethersdelight:powdery_logs",['mynethersdelight:powdery_block', 'mynethersdelight:stripped_powdery_block'])
  event.add("minecraft:warped_logs",['minecraft:warped_stem', 'minecraft:warped_hyphae', 'minecraft:stripped_warped_stem', 'minecraft:stripped_warped_hyphae'])
  event.add("minecraft:crimson_logs",['minecraft:crimson_stem', 'minecraft:crimson_hyphae', 'minecraft:stripped_crimson_stem', 'minecraft:stripped_crimson_hyphae'])
  event.add("wizards_reborn:cork_bamboo_logs","wizards_reborn:cork_bamboo_block")
  event.add("minecraft:bamboo_logs",["minecraft:bamboo_block","minecraft:stripped_bamboo_block"])
  event.add("thermal:rubberwood_logs","#forge:rubberwood_logs")
  event.add("twilightforest:sorting_logs","#twilightforest:sortwood_logs")
  event.add("twilightforest:transformation_logs","#twilightforest:transwood_logs")
  event.add("twilightforest:time_logs","#twilightforest:timewood_logs")
  event.add("twilightforest:dark_logs","#twilightforest:darkwood_logs")
  event.add("ars_nouveau:archwood_logs", [
    'ars_nouveau:blue_archwood_log',
    'ars_nouveau:blue_archwood_wood',
    'ars_nouveau:red_archwood_log',
    'ars_nouveau:red_archwood_wood',
    'ars_nouveau:purple_archwood_log',
    'ars_nouveau:purple_archwood_wood',
    'ars_nouveau:green_archwood_log',
    'ars_nouveau:green_archwood_wood',
    'ars_nouveau:stripped_blue_archwood_log',
    'ars_nouveau:stripped_blue_archwood_wood',
    'ars_nouveau:stripped_green_archwood_log',
    'ars_nouveau:stripped_green_archwood_wood',
    'ars_nouveau:stripped_red_archwood_log',
    'ars_nouveau:stripped_red_archwood_wood',
    'ars_nouveau:stripped_purple_archwood_log',
    'ars_nouveau:stripped_purple_archwood_wood'
  ])

  event.add("minecraft:stairs", [
    "natures_spirit:xeric_thatch_stairs",
    "#minecraft:concrete_stairs",
    "twigs:cobblestone_brick_stairs",
    "twigs:mossy_cobblestone_brick_stairs",
    "twigs:polished_tuff_stairs",
    "twigs:polished_tuff_brick_stairs",
    "twigs:polished_calcite_stairs",
    "twigs:polished_calcite_brick_stairs",
    "create:waxed_oxidized_copper_tile_stairs",
    "create:waxed_weathered_copper_tile_stairs",
    "create:waxed_exposed_copper_tile_stairs",
    "create:waxed_copper_tile_stairs",
    "create:oxidized_copper_tile_stairs",
    "create:weathered_copper_tile_stairs",
    "create:exposed_copper_tile_stairs",
    "create:copper_tile_stairs",
    "create:waxed_oxidized_copper_shingle_stairs",
    "create:waxed_weathered_copper_shingle_stairs",
    "create:waxed_exposed_copper_shingle_stairs",
    "create:waxed_copper_shingle_stairs",
    "create:copper_shingle_stairs",
    "create:exposed_copper_shingle_stairs",
    "create:weathered_copper_shingle_stairs",
    "create:oxidized_copper_shingle_stairs",
    "copycats:copycat_vertical_stairs",
    "copycats:copycat_stairs",
    "deep_aether:polished_clorite_stairs",
    "deep_aether:raw_clorite_stairs",
    "deep_aether:polished_aseterite_stairs",
    "ars_nouveau:smooth_gilded_sourcestone_small_bricks_stairs",
    "ars_nouveau:smooth_gilded_sourcestone_alternating_stairs",
    "ars_nouveau:smooth_gilded_sourcestone_large_bricks_stairs",
    "ars_nouveau:smooth_gilded_sourcestone_basketweave_stairs",
    "ars_nouveau:smooth_gilded_sourcestone_mosaic_stairs",
    "ars_nouveau:gilded_sourcestone_small_bricks_stairs",
    "ars_nouveau:gilded_sourcestone_large_bricks_stairs",
    "ars_nouveau:gilded_sourcestone_alternating_stairs",
    "ars_nouveau:gilded_sourcestone_basketweave_stairs",
    "ars_nouveau:gilded_sourcestone_mosaic_stairs",
    "ars_nouveau:smooth_sourcestone_small_bricks_stairs",
    "ars_nouveau:smooth_sourcestone_stairs",
    "ars_nouveau:smooth_sourcestone_large_bricks_stairs",
    "ars_nouveau:smooth_sourcestone_alternating_stairs",
    "ars_nouveau:smooth_sourcestone_mosaic_stairs",
    "ars_nouveau:smooth_sourcestone_basketweave_stairs",
    "ars_nouveau:sourcestone_small_bricks_stairs",
    "ars_nouveau:sourcestone_large_bricks_stairs",
    "ars_nouveau:sourcestone_alternating_stairs",
    "ars_nouveau:sourcestone_basketweave_stairs",
    "ars_nouveau:sourcestone_mosaic_stairs",
    "ars_nouveau:sourcestone_stairs",
    "vintagedelight:mixed_salt_brick_stairs",
    "vintagedelight:salt_brick_stairs",
    "vintagedelight:vine_tile_stairs",
    "astrological:cracked_light_jade_tiles_stairs",
    "astrological:light_jade_tiles_stairs",
    "astrological:light_jade_stairs",
    "astrological:reinforced_jade_stairs",
    "astrological:polished_jade_stairs",
    "astrological:jade_bricks_stairs",
    "astrological:jade_stairs",
    "astrological:triphylite_stairs",
    "astrological:purpurite_tiles_stairs",
    "astrological:purpurite_stairs",
    "immersive_weathering:waxed_rusted_cut_iron_stairs",
    "immersive_weathering:waxed_rusted_plate_iron_stairs",
    "immersive_weathering:waxed_weathered_cut_iron_stairs",
    "immersive_weathering:waxed_weathered_plate_iron_stairs",
    "immersive_weathering:waxed_exposed_cut_iron_stairs",
    "immersive_weathering:waxed_exposed_plate_iron_stairs",
    "immersive_weathering:waxed_cut_iron_stairs",
    "immersive_weathering:waxed_plate_iron_stairs",
    "immersive_weathering:rusted_cut_iron_stairs",
    "immersive_weathering:rusted_plate_iron_stairs",
    "immersive_weathering:cracked_brick_stairs",
    "immersive_weathering:mossy_brick_stairs",
    "immersive_weathering:cracked_prismarine_brick_stairs",
    "immersive_weathering:cracked_nether_brick_stairs",
    "immersive_weathering:cracked_polished_blackstone_brick_stairs",
    "immersive_weathering:cracked_end_stone_brick_stairs",
    "immersive_weathering:plate_iron_stairs",
    "immersive_weathering:cut_iron_stairs",
    "immersive_weathering:exposed_plate_iron_stairs",
    "immersive_weathering:exposed_cut_iron_stairs",
    "immersive_weathering:weathered_plate_iron_stairs",
    "immersive_weathering:weathered_cut_iron_stairs",
    "immersive_weathering:cracked_deepslate_tile_stairs",
    "immersive_weathering:cracked_deepslate_brick_stairs",
    "immersive_weathering:sandy_stone_brick_stairs",
    "immersive_weathering:snowy_stone_brick_stairs",
    "immersive_weathering:cracked_stone_brick_stairs",
    "immersive_weathering:sandy_cobblestone_stairs",
    "immersive_weathering:snowy_cobblestone_stairs",
    "immersive_weathering:sandy_stone_stairs",
    "immersive_weathering:snowy_stone_stairs",
    "immersive_weathering:mossy_stone_stairs",
    "immersive_weathering:charred_stairs",
  ]);
  event.remove("minecraft:stairs",[
    "deep_aether:blightmoss_holystone_brick_stairs",
    'deep_aether:blightmoss_holystone_tile_stairs',
    'deep_aether:gilded_holystone_tile_stairs',
    'deep_aether:gilded_holystone_brick_stairs'
  ])

  event.add("minecraft:slabs", "#quark:vertical_slabs");
  event.add("minecraft:slabs", [
    "twigs:bamboo_thatch_slab",
    "twigs:cobblestone_brick_slab",
    "twigs:mossy_cobblestone_brick_slab",
    "twigs:tuff_slab",
    "twigs:polished_tuff_slab",
    "twigs:polished_tuff_brick_slab",
    "twigs:calcite_slab",
    "twigs:polished_calcite_slab",
    "twigs:polished_calcite_brick_slab",
    "create:waxed_oxidized_copper_tile_slab",
    "create:waxed_weathered_copper_tile_slab",
    "create:waxed_exposed_copper_tile_slab",
    "create:waxed_copper_tile_slab",
    "create:oxidized_copper_tile_slab",
    "create:weathered_copper_tile_slab",
    "create:exposed_copper_tile_slab",
    "create:copper_tile_slab",
    "create:waxed_oxidized_copper_shingle_slab",
    "create:waxed_weathered_copper_shingle_slab",
    "create:waxed_exposed_copper_shingle_slab",
    "create:waxed_copper_shingle_slab",
    "create:oxidized_copper_shingle_slab",
    "create:weathered_copper_shingle_slab",
    "create:exposed_copper_shingle_slab",
    "create:copper_shingle_slab",
    "copycats:copycat_slab",
    "deep_aether:polished_clorite_slab",
    "deep_aether:raw_clorite_slab",
    "deep_aether:polished_aseterite_slab",
    "ars_nouveau:smooth_gilded_sourcestone_small_bricks_slab",
    "ars_nouveau:smooth_gilded_sourcestone_large_bricks_slab",
    "ars_nouveau:smooth_gilded_sourcestone_alternating_slab",
    "ars_nouveau:smooth_gilded_sourcestone_basketweave_slab",
    "ars_nouveau:smooth_gilded_sourcestone_mosaic_slab",
    "ars_nouveau:gilded_sourcestone_small_bricks_slab",
    "ars_nouveau:gilded_sourcestone_large_bricks_slab",
    "ars_nouveau:gilded_sourcestone_alternating_slab",
    "ars_nouveau:gilded_sourcestone_basketweave_slab",
    "ars_nouveau:gilded_sourcestone_mosaic_slab",
    "ars_nouveau:smooth_sourcestone_small_bricks_slab",
    "ars_nouveau:smooth_sourcestone_slab",
    "ars_nouveau:smooth_sourcestone_large_bricks_slab",
    "ars_nouveau:smooth_sourcestone_alternating_slab",
    "ars_nouveau:smooth_sourcestone_mosaic_slab",
    "ars_nouveau:smooth_sourcestone_basketweave_slab",
    "ars_nouveau:sourcestone_small_bricks_slab",
    "ars_nouveau:sourcestone_large_bricks_slab",
    "ars_nouveau:sourcestone_alternating_slab",
    "ars_nouveau:sourcestone_basketweave_slab",
    "ars_nouveau:sourcestone_mosaic_slab",
    "ars_nouveau:sourcestone_slab",
    "vintagedelight:mixed_salt_brick_slab",
    "vintagedelight:salt_brick_slab",
    "vintagedelight:vine_tile_slab",
    "craftingstation:crafting_station_slab",
    "astrological:cracked_light_jade_tiles_slab",
    "astrological:light_jade_tiles_slab",
    "astrological:light_jade_slab",
    "astrological:reinforced_jade_slab",
    "astrological:polished_jade_slab",
    "astrological:jade_bricks_slab",
    "astrological:jade_slab",
    "astrological:triphylite_slab",
    "astrological:purpurite_tiles_slab",
    "astrological:purpurite_slab",
    "astrological:marbled_jade_slab",
    "immersive_weathering:waxed_rusted_cut_iron_slab",
    "immersive_weathering:waxed_rusted_plate_iron_slab",
    "immersive_weathering:waxed_weathered_cut_iron_slab",
    "immersive_weathering:waxed_weathered_plate_iron_slab",
    "immersive_weathering:waxed_exposed_cut_iron_slab",
    "immersive_weathering:waxed_exposed_plate_iron_slab",
    "immersive_weathering:waxed_cut_iron_slab",
    "immersive_weathering:waxed_plate_iron_slab",
    "immersive_weathering:rusted_cut_iron_slab",
    "immersive_weathering:rusted_plate_iron_slab",
    "immersive_weathering:weathered_cut_iron_slab",
    "immersive_weathering:weathered_plate_iron_slab",
    "immersive_weathering:exposed_cut_iron_slab",
    "immersive_weathering:exposed_plate_iron_slab",
    "immersive_weathering:cut_iron_slab",
    "immersive_weathering:plate_iron_slab",
    "immersive_weathering:cracked_end_stone_brick_slab",
    "immersive_weathering:cracked_polished_blackstone_brick_slab",
    "immersive_weathering:cracked_nether_brick_slab",
    "immersive_weathering:cracked_prismarine_brick_slab",
    "immersive_weathering:mossy_brick_slab",
    "immersive_weathering:cracked_brick_slab",
    "immersive_weathering:cracked_deepslate_tile_slab",
    "immersive_weathering:cracked_deepslate_brick_slab",
    "immersive_weathering:sandy_stone_brick_slab",
    "immersive_weathering:snowy_stone_brick_slab",
    "immersive_weathering:cracked_stone_brick_slab",
    "immersive_weathering:sandy_cobblestone_slab",
    "immersive_weathering:snowy_cobblestone_slab",
    "immersive_weathering:sandy_stone_slab",
    "immersive_weathering:snowy_stone_slab",
    "immersive_weathering:mossy_stone_slab",
    "immersive_weathering:charred_slab",
    "immersive_weathering:waxed_cut_iron_slab",
    "immersive_weathering:waxed_plate_iron_slab",
    "immersive_weathering:rusted_cut_iron_slab",
    "immersive_weathering:rusted_plate_iron_slab",
    "immersive_weathering:weathered_cut_iron_slab",
    "immersive_weathering:weathered_plate_iron_slab",
    "immersive_weathering:exposed_cut_iron_slab",
    "immersive_weathering:exposed_plate_iron_slab",
    "immersive_weathering:cut_iron_slab",
    "immersive_weathering:plate_iron_slab",
    "immersive_weathering:cracked_end_stone_brick_slab",
    "immersive_weathering:cracked_polished_blackstone_brick_slab",
    "immersive_weathering:cracked_nether_brick_slab",
    "immersive_weathering:cracked_prismarine_brick_slab",
    "immersive_weathering:mossy_brick_slab",
    "immersive_weathering:cracked_brick_slab",
    "immersive_weathering:cracked_deepslate_tile_slab",
    "immersive_weathering:cracked_deepslate_brick_slab",
    "immersive_weathering:sandy_stone_brick_slab",
    "immersive_weathering:snowy_stone_brick_slab",
    "immersive_weathering:cracked_stone_brick_slab",
    "immersive_weathering:sandy_cobblestone_slab",
    "immersive_weathering:snowy_cobblestone_slab",
    "immersive_weathering:sandy_stone_slab",
    "immersive_weathering:snowy_stone_slab",
    "immersive_weathering:mossy_stone_slab",
    "immersive_weathering:charred_slab",
    'natures_spirit:kaolin_brick_slab',
    'natures_spirit:white_kaolin_brick_slab',
    'natures_spirit:light_gray_kaolin_brick_slab',
    'natures_spirit:gray_kaolin_brick_slab',
    'natures_spirit:black_kaolin_brick_slab',
    'natures_spirit:brown_kaolin_brick_slab',
    'natures_spirit:red_kaolin_brick_slab',
    'natures_spirit:orange_kaolin_brick_slab',
    'natures_spirit:yellow_kaolin_brick_slab',
    'natures_spirit:lime_kaolin_brick_slab',
    'natures_spirit:green_kaolin_brick_slab',
    'natures_spirit:cyan_kaolin_brick_slab',
    'natures_spirit:light_blue_kaolin_brick_slab',
    'natures_spirit:blue_kaolin_brick_slab',
    'natures_spirit:purple_kaolin_brick_slab',
    'natures_spirit:magenta_kaolin_brick_slab',
    'natures_spirit:pink_kaolin_brick_slab',
    'minecraft:white_concrete_slab',
    'minecraft:light_gray_concrete_slab',
    'minecraft:gray_concrete_slab',
    'minecraft:black_concrete_slab',
    'minecraft:brown_concrete_slab',
    'minecraft:red_concrete_slab',
    'minecraft:orange_concrete_slab',
    'minecraft:yellow_concrete_slab',
    'minecraft:lime_concrete_slab',
    'minecraft:green_concrete_slab',
    'minecraft:cyan_concrete_slab',
    'minecraft:light_blue_concrete_slab',
    'minecraft:blue_concrete_slab',
    'minecraft:purple_concrete_slab',
    'minecraft:magenta_concrete_slab',
    'minecraft:pink_concrete_slab',
    'natures_spirit:xeric_thatch_slab'
  ]);
  event.remove("minecraft:slabs",[
    'minecraft:petrified_oak_slab',
    'deep_aether:blightmoss_holystone_brick_slab',
    'deep_aether:blightmoss_holystone_tile_slab',
    "astrological:marbled_jade_slab",
    "twigs:calcite_slab",
    'deep_aether:gilded_holystone_tile_slab',
    'deep_aether:gilded_holystone_brick_slab'
  ])

  event.add("minecraft:walls", [
    "quark:paper_wall",
    "quark:paper_wall_big",
    "quark:paper_wall_sakura",
    "twigs:cobblestone_brick_wall",
    "twigs:mossy_cobblestone_brick_wall",
    "twigs:polished_tuff_brick_wall",
    "twigs:polished_calcite_brick_wall",
    "immersive_weathering:sandy_stone_wall",
    "immersive_weathering:snowy_stone_wall",
    "immersive_weathering:mossy_stone_wall",
    "immersive_weathering:stone_wall",
    "immersive_weathering:cracked_brick_wall",
    "astrological:purpurite_wall",
    "astrological:purpurite_tiles_wall",
    "immersive_weathering:mossy_brick_wall",
    "immersive_weathering:prismarine_brick_wall",
    "astrological:triphylite_wall",
    "astrological:jade_wall",
    "immersive_weathering:cracked_prismarine_brick_wall",
    "immersive_weathering:dark_prismarine_wall",
    "astrological:jade_bricks_wall",
    "astrological:polished_jade_wall",
    "immersive_weathering:cracked_nether_brick_wall",
    "immersive_weathering:cracked_polished_blackstone_brick_wall",
    "astrological:reinforced_jade_wall",
    "astrological:light_jade_wall",
    "immersive_weathering:cracked_end_stone_brick_wall",
    "astrological:light_jade_tiles_wall",
    "astrological:cracked_light_jade_tiles_wall",
    "vintagedelight:salt_brick_wall",
    "vintagedelight:mixed_salt_brick_wall",
    "immersive_weathering:cracked_deepslate_tile_wall",
    "immersive_weathering:cracked_deepslate_brick_wall",
    "immersive_weathering:sandy_stone_brick_wall",
    "immersive_weathering:snowy_stone_brick_wall",
    "immersive_weathering:cracked_stone_brick_wall",
    "immersive_weathering:sandy_cobblestone_wall",
    "immersive_weathering:snowy_cobblestone_wall",
    "copycats:copycat_wall",
    "astrological:selenite_wall",
    "deep_aether:raw_clorite_wall",
  ]);

  event.add("minecraft:fences", [
    "immersive_weathering:charred_fence",
    "supplementaries:wicker_fence",
    "copycats:copycat_fence",
    "twilightforest:wrought_iron_fence",
  ]);

  event.add("minecraft:fence_gates", [
    "wizards_reborn:arcane_wood_fence_gate",
    "wizards_reborn:cork_bamboo_fence_gate",
    "wizards_reborn:innocent_wood_fence_gate",
    "immersive_weathering:charred_fence_gate",
    "quark:nether_brick_fence_gate",
    "twilightforest:mining_fence_gate",
    "twilightforest:transformation_fence_gate",
    "twilightforest:time_fence_gate",
    "twilightforest:dark_fence_gate",
    "twilightforest:mangrove_fence_gate",
    "twilightforest:canopy_fence_gate",
    "twilightforest:twilight_oak_fence_gate",
    "ancient_aether:sakura_fence_gate",
    "ancient_aether:highsproot_fence_gate",
    "aether:skyroot_fence_gate",
    "ars_nouveau:archwood_fence_gate",
    "mynethersdelight:powdery_fence_gate",
    "twilightforest:sorting_fence_gate",
    "copycats:copycat_fence_gate",
    "thermal:rubberwood_fence_gate",
  ]);
  event.add("handcrafted:pots", [
    "twigs:magenta_silt_pot",
    "twigs:cyan_silt_pot",
    "twigs:orange_silt_pot",
    "twigs:gray_silt_pot",
    "twigs:pink_silt_pot",
    "twigs:light_blue_silt_pot",
    "twigs:yellow_silt_pot",
    "twigs:black_silt_pot",
    "twigs:silt_pot",
    "twigs:blue_silt_pot",
    "twigs:lime_silt_pot",
    "twigs:brown_silt_pot",
    "twigs:white_silt_pot",
    "twigs:light_gray_silt_pot",
    "twigs:red_silt_pot",
    "twigs:green_silt_pot",
    "twigs:purple_silt_pot",
    "minecraft:flower_pot",
    "minecraft:decorated_pot",
  ]);
  event.add("minecraft:candles", "#supplementaries:candle_holders");
  event.add("c:glass_panes", "#forge:glass_panes");
  event.add("c:glass_panes", [
    "immersive_weathering:tinted_glass_pane",
    "immersive_weathering:frosty_glass_pane",
    "rubinated_nether:ornate_ruby_glass_pane",
  ]);
  event.add("minecraft:banners", "#supplementaries:flags");
  event.add("c:terracotta_shingles", [
    "quark:green_shingles",
    "quark:lime_shingles",
    "quark:yellow_shingles",
    "quark:orange_shingles",
    "quark:red_shingles",
    "quark:brown_shingles",
    "quark:black_shingles",
    "quark:pink_shingles",
    "quark:cyan_shingles",
    "quark:light_blue_shingles",
    "quark:blue_shingles",
    "quark:purple_shingles",
    "quark:magenta_shingles",
    "quark:gray_shingles",
    "quark:light_gray_shingles",
    "quark:white_shingles",
    "quark:shingles",
  ]);
  event.add("minecraft:terracotta", "#c:terracota_shingles");

  event.add("c:dusts", [
    "thermal:ender_pearl_dust",
    "thermal:sawdust",
    "twilightforest:borer_essence",
    "irons_spellbooks:arcane_essence",
    "irons_spellbooks:cinder_essence",
    "enigmaticlegacy:soul_dust",
    "enigmaticlegacy:astral_dust",
    "vintagedelight:salt_dust",
    "waystones:warp_dust",
  ]);

  event.add("c:ingots", [
    "enigmaticlegacy:etherium_ingot",
    "enigmaticlegacy:evil_ingot",
    "irons_spellbooks:arcane_ingot",
    "naturesaura:infused_iron",
    "naturesaura:sky_ingot",
    "naturesaura:tainted_gold",
    "naturesaura:depth_ingot"
  ]);

  event.add("minecraft:buttons", [
    "thermal:rubberwood_button",
    "copycats:copycat_wooden_button",
    "copycats:copycat_stone_button",
    "wizards_reborn:innocent_wood_button",
  ]);

  event.add("minecraft:pressure_plates", "#minecraft:wooden_pressure_plates");
  event.add("minecraft:pressure_plates", [
    "minecraft:stone_pressure_plate",
    "minecraft:polished_blackstone_pressure_plate",
    "quark:obsidian_pressure_plate",
    "aether:holystone_pressure_plate",
    "wizards_reborn:polished_wisestone_pressure_plate",
    "thermal:rubberwood_pressure_plate",
    "minecraft:heavy_weighted_pressure_plate",
    "minecraft:light_weighted_pressure_plate",
    "copycats:copycat_light_weighted_pressure_plate",
    "copycats:copycat_heavy_weighted_pressure_plate",
  ]);

  event.add("minecraft:doors", [
    "immersive_weathering:exposed_iron_door",
    "immersive_weathering:weathered_iron_door",
    "immersive_weathering:rusted_iron_door",
    "immersive_weathering:waxed_iron_door",
    "immersive_weathering:waxed_exposed_iron_door",
    "immersive_weathering:waxed_weathered_iron_door",
    "copycats:copycat_iron_door",
    "ancient_aether:aerogel_glass_door",
    "immersive_weathering:waxed_rusted_iron_door",
  ]);

  event.add("minecraft:trapdoors", [
    "immersive_weathering:waxed_rusted_iron_trapdoor",
    "immersive_weathering:waxed_weathered_iron_trapdoor",
    "immersive_weathering:waxed_exposed_iron_trapdoor",
    "immersive_weathering:waxed_iron_trapdoor",
    "ancient_aether:aerogel_glass_trapdoor",
    "immersive_weathering:exposed_iron_trapdoor",
    "immersive_weathering:weathered_iron_trapdoor",
    "immersive_weathering:rusted_iron_trapdoor",
    "thermal:rubberwood_trapdoor",
    "copycats:copycat_iron_trapdoor",
    "copycats:copycat_trapdoor",
  ]);

  event.add("minecraft:wooden_trapdoors", "thermal:rubberwood_trapdoor");

  event.add("waystones:waystones", [
    "waystones:blackstone_waystone",
    "waystones:end_stone_waystone",
    "waystones:deepslate_waystone",
  ]);

  event.add("minecraft:bookshelf_books", [
    'solcarrot:food_book',
    'solonion:food_book',
    'ftbquests:book',
    'kubejs:magic_book'
  ])

});
