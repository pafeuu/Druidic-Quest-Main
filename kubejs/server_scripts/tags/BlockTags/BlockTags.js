ServerEvents.tags("block", (event) => {

  event.add("dq:uranium_crater_cannot_replace",["minecraft:features_cannot_replace","air"])
  event.add("minecraft:features_cannot_replace",[
    'minecraft:nether_bricks',
    'minecraft:nether_brick_fence',
    'quark:lootr_nether_brick_chest',
    'minecraft:polished_blackstone',
    'minecraft:polished_blackstone_bricks',
    'minecraft:cracked_polished_blackstone_bricks',
    'supplementaries:blackstone_tile',
    'minecraft:blackstone',
    'quark:blackstone_bricks',
    'rubinated_nether:rubinated_blackstone',
    'minecraft:gilded_blackstone',
    'minecraft:blackstone_stairs',
    'minecraft:polished_blackstone_stairs',
    'minecraft:polished_blackstone_brick_stairs',
    'supplementaries:blackstone_tile_stairs',
    'immersive_weathering:cracked_polished_blackstone_brick_stairs',
    'quark:blackstone_bricks_stairs',
    'minecraft:blackstone_slab',
    'minecraft:polished_blackstone_slab',
    'minecraft:polished_blackstone_brick_slab',
    'supplementaries:blackstone_tile_slab',
    'immersive_weathering:cracked_polished_blackstone_brick_slab',
    'quark:blackstone_bricks_slab'
  ])

  event.add("minecraft:mineable/pickaxe", [
    "mbd2:elemental_binder",
    "mbd2:elemental_evaporator",
    "mbd2:elemental_infuser",
    "mbd2:elemental_extractor",
    "mbd2:elemental_recycler",
    "mbd2:basic_recycler",
    "mbd2:phytogenic_insolator",
    "mbd2:alloy_kiln",
  ]);

  event.removeAll("create:passive_boiler_heaters")
  event.add("minecraft:basalt_ore_replaceables", "minecraft:basalt");

  event.add("minecraft:needs_iron_tool", [
    "mbd2:elemental_binder",
    "mbd2:elemental_evaporator",
    "mbd2:elemental_infuser",
    "mbd2:elemental_extractor",
    "mbd2:elemental_recycler",
    "mbd2:phytogenic_insolator",
    "mbd2:alloy_kiln",
  ]);

  event.add("treeliable:leaves_like", [
  ])

  event.add("minecraft:needs_stone_tool", ["mbd2:basic_recycler"]);

  event.add("druidic_quest:terraformer", "#forge:stone");
  event.add("druidic_quest:terraformer", "#minecraft:dirt");
  event.add("druidic_quest:terraformer", "#minecraft:sand");

  event.add("forge:stripped_logs", [
    "thermal:stripped_rubberwood_log",
    "twilightforest:stripped_sorting_log",
    "twilightforest:stripped_mining_log",
    "twilightforest:stripped_transformation_log",
    "twilightforest:stripped_time_log",
    "twilightforest:stripped_dark_log",
    "twilightforest:stripped_mangrove_log",
    "twilightforest:stripped_canopy_log",
    "twilightforest:stripped_twilight_oak_log",
    "aether_redux:stripped_glacia_log",
    "aether_redux:stripped_crystal_log",
    "aether_redux:stripped_blightwillow_log",
    "aether_redux:stripped_fieldsproot_log",
    "aether:stripped_skyroot_log",
    "deep_aether:stripped_sunroot_log",
    "deep_aether:stripped_conberry_log",
    "deep_aether:stripped_cruderoot_log",
    "deep_aether:stripped_yagroot_log",
    "deep_aether:stripped_roseroot_log",
    "architects_palette:stripped_twisted_log",
    "ars_nouveau:stripped_blue_archwood_log",
    "ars_nouveau:stripped_purple_archwood_log",
    "ars_nouveau:stripped_red_archwood_log",
    "ars_nouveau:stripped_green_archwood_log",
    "ancient_aether:stripped_highsproot_log",
    "minecraft:stripped_cherry_log",
    "minecraft:stripped_mangrove_log",
    "minecraft:stripped_dark_oak_log",
    "minecraft:stripped_acacia_log",
    "minecraft:stripped_jungle_log",
    "minecraft:stripped_birch_log",
    "minecraft:stripped_spruce_log",
    "minecraft:stripped_oak_log",
  ]);

  event.add("irons_spellbooks:spectral_hammer_mineable", [
    "twigs:schist",
    "twigs:rhyolite",
    "immersiveweathering:mossy_stone",
    'natures_spirit:red_moss_block',
    'natures_spirit:pink_sandstone',
    'natures_spirit:travertine',
    'natures_spirit:chert',
    'natures_spirit:kaolin',
    'natures_spirit:white_kaolin',
    'natures_spirit:light_gray_kaolin',
    'natures_spirit:gray_kaolin',
    'natures_spirit:black_kaolin',
    'natures_spirit:brown_kaolin',
    'natures_spirit:red_kaolin',
    'natures_spirit:orange_kaolin',
    'natures_spirit:yellow_kaolin',
    'natures_spirit:lime_kaolin',
    'natures_spirit:green_kaolin',
    'natures_spirit:cyan_kaolin',
    'natures_spirit:light_blue_kaolin',
    'natures_spirit:blue_kaolin',
    'natures_spirit:purple_kaolin',
    'natures_spirit:magenta_kaolin',
    'natures_spirit:pink_kaolin',
    'natures_spirit:white_chalk',
    'natures_spirit:light_gray_chalk',
    'natures_spirit:gray_chalk',
    'natures_spirit:black_chalk',
    'natures_spirit:brown_chalk',
    'natures_spirit:red_chalk',
    'natures_spirit:orange_chalk',
    'natures_spirit:yellow_chalk',
    'natures_spirit:lime_chalk',
    'natures_spirit:green_chalk',
    'natures_spirit:cyan_chalk',
    'natures_spirit:light_blue_chalk',
    'natures_spirit:blue_chalk',
    'natures_spirit:purple_chalk',
    'natures_spirit:magenta_chalk'
  ]);

  let grass = [
    "immersive_weathering:frosty_grass",
    "immersive_weathering:dune_grass",
  ];

  let pickaxeable = [
    "#forge:glass",
    "#forge:glass_panes",
    "#chipped:glass",
    "beacon",
    "skeleton_skull",
    "wither_skeleton_skull",
    "player_head",
    "ars_nouveau:agronomic_sourcelink",
  ];

  let axeable = [
    "skeleton_skull",
    "wither_skeleton_skull",
    "player_head",
    "supplementaries:sack",
    "quark:bonded_leather",
  ];

  let hoeable = ["supplementaries:sack", "naturesaura:golden_leaves"];

  let knifeable = ["quark:bonded_leather"];

  pickaxeable.forEach((id) => {
    event.add("minecraft:mineable/pickaxe", id);
  });

  axeable.forEach((id) => {
    event.add("minecraft:mineable/axe", id);
  });

  hoeable.forEach((id) => {
    event.add("minecraft:mineable/hoe", id);
  });

  knifeable.forEach((id) => {
    event.add("farmersdelight:mineable/knife", id);
  });

  grass.forEach((id) => {
    event.add("forge:tall_grass", id);
  });

  event.add("minecraft:needs_diamond_tool", [
    "minecraft:spawner",
    "quark:monster_box",
    "minecraft:beacon",
  ]);

  const Waystones = [
    "waystones:waystone",
    "waystones:sandy_waystone",
    "waystones:mossy_waystone",
    "waystones:deepslate_waystone",
    "waystones:end_stone_waystone",
    "waystones:blackstone_waystone",
  ];

  event.add("ars_nouveau:break_blacklist", Waystones);

  event.add("create:non_breakable", Waystones);

  event.add("dq:tiab_blacklist", ["naturesaura:blast_furnace_booster"]);

  event.add("forge:ores", ["minecraft:glowstone"]);

  const gravityBlacklist = [
    "minecraft:budding_amethyst",
    "minecraft:reinforced_deepslate",
  ];
  event.add("aether:gravitite_ability_blacklist", gravityBlacklist);

  event.add("ars_nouveau:gravity_blacklist", gravityBlacklist);

  event.add("forge:relocation_not_supported", gravityBlacklist);

  event.add("twilightforest:portal/decoration", [
    'minecraft:short_dry_grass',
    'minecraft:tall_dry_grass',
    'deep_aether:tall_golden_grass',
    'deep_aether:medium_golden_grass',
    'deep_aether:short_golden_grass',
    'deep_aether:mini_golden_grass',
    'deep_aether:tall_feather_grass',
    'deep_aether:feather_grass',
    'ancient_aether:sky_grass',
    'minecraft:grass',
    'immersive_weathering:frosty_grass',
    'immersive_weathering:dune_grass',
    'minecraft:tall_grass',
    'minecraft:seagrass',
    'wizards_reborn:shiny_clover',
    'supplementaries:wild_flax',
    'naturesaura:end_flower',
    'naturesaura:aura_bloom',
    'farmersdelight:wild_cabbages',
    'farmersdelight:wild_onions',
    'farmersdelight:wild_tomatoes',
    'farmersdelight:wild_carrots',
    'farmersdelight:wild_potatoes',
    'farmersdelight:wild_beetroots',
    'farmersdelight:wild_rice']
  )

});
