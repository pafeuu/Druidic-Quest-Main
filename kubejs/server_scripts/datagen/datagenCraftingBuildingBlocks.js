
ServerEvents.recipes(event=>{
    if (generateNewDataFiles==false)
        return;

    Ingredient.of(["#minecraft:stairs"]).subtract("#minecraft:wooden_stairs").itemIds.forEach(stair=>{

        let split = stair.split(":")
        let mod_id = split[0]
        let itemName = split[1]
        let originalBlock = stair.replace("_stairs","")
        
        if(mod_id=="copycats")
            return;
        if(mod_id!=="quark" && mod_id!=="botania" && mod_id!=="ars_nouveau")
            originalBlock = originalBlock.replace("brick","bricks")
        
        if(originalBlock=="quark:calcite"||originalBlock=="quark:dripstone_block")
            originalBlock = originalBlock.replace("quark","minecraft")
        
        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`+".json",{
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "# ",
                    "##"
                ],
                "key": {
                    "#": {
                    "item": originalBlock
                    }
                },
                "result": {
                    "item": stair,
                    "count": 4
                }
            }
            )

    })
    
    
    Ingredient.of("#minecraft:slabs").subtract(["#minecraft:wooden_slabs","#quark:vertical_slabs"]).itemIds.forEach(slab=>{

        let split = slab.split(":")
        let mod_id = split[0]
        let itemName = split[1]
        let originalBlock = slab.replace("_slab","")

        if(mod_id=="copycats")
            return;

        if(mod_id=="craftingstation")
            return;

        if(mod_id!=="quark" && mod_id!=="botania" && mod_id!=="ars_nouveau")
        {
            originalBlock = originalBlock.replace("brick","bricks")
        }

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`+".json",{
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "##"
                ],
                "key": {
                    "#": {
                    "item": originalBlock
                    }
                },
                "result": {
                    "item": slab,
                    "count": 4
                }
            }
            )

    })
    
    Ingredient.of("#minecraft:planks").itemIds.forEach(plank=>{

        let split = plank.split(":")
        let mod_id = split[0]
        let itemName = split[1]
        let slab = plank.replace("_planks", "_slab")
        let pressurePlate = plank.replace("_planks", "_pressure_plate")
        let stairs = plank.replace("_planks", "_stairs")
        let trapdoor = plank.replace("_planks", "_trapdoor")
        let door = plank.replace("_planks", "_door")
        
        if (mod_id=="everycomp")
           return;

        if (mod_id=="botania")
           return;
        
        if (itemName.startsWith("vertical"))
            return;
        

        if(mod_id=="quark"){
            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","slab")+".json",{
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "##"
                ],
                "key": {
                    "#": {
                    "item": plank
                    }
                },
                "result": {
                    "item": plank+"_slab",
                    "count": 4
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","stairs")+".json",{
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "# ",
                    "##"
                ],
                "key": {
                    "#": {
                    "item": plank
                    }
                },
                "result": {
                    "item": plank+"_stairs",
                    "count": 4
                }
            }
            )
            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","pressure_plate")+`.json`,{
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                    "item": plank+"_slab"
                    }
                ],
                "result": {
                    "item": pressurePlate,
                    "count": 1
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","door")+".json",{
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "##",
                    "##",
                    "##"
                ],
                "key": {
                    "#": {
                    "item": plank+"_slab"
                    }
                },
                "result": {
                    "item": door,
                    "count": 3
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","trapdoor")+".json",{
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "###",
                    "###"
                ],
                "key": {
                    "#": {
                    "item": plank+"_slab"
                    }
                },
                "result": {
                    "item": trapdoor,
                    "count": 6
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks","pressure_plate")+`.json`,{
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                    "item": pressurePlate
                    }
                ],
                "result": {
                    "item": plank+"_slab",
                    "count": 1
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks","door")+`.json`,{
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                    "item": door
                    }
                ],
                "result": {
                    "item": plank+"_slab",
                    "count": 2
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks","trapdoor")+`.json`,{
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                    "item": trapdoor
                    }
                ],
                "result": {
                    "item": plank+"_slab",
                    "count": 1
                }
            })
        }
        else{

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","slab")+".json",{
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "##"
                ],
                "key": {
                    "#": {
                    "item": plank
                    }
                },
                "result": {
                    "item": slab,
                    "count": 4
                }
            }
            )

            JsonIO.write(`kubejs/data/${mod_id}/recipes/${itemName}`.replace("planks","stairs")+".json",{
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "# ",
                    "##"
                ],
                "key": {
                    "#": {
                    "item": plank
                    }
                },
                "result": {
                    "item": stairs,
                    "count": 4
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","pressure_plate")+`.json`,{
            "type": "minecraft:crafting_shapeless",
            "ingredients": [
                {
                "item": slab
                }
            ],
            "result": {
                "item": pressurePlate,
                "count": 1
            }
        })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","door")+".json",{
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "##",
                    "##",
                    "##"
                ],
                "key": {
                    "#": {
                    "item": slab
                    }
                },
                "result": {
                    "item": door,
                    "count": 3
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","trapdoor")+".json",{
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "###",
                    "###"
                ],
                "key": {
                    "#": {
                    "item": slab
                    }
                },
                "result": {
                    "item": trapdoor,
                    "count": 6
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks","pressure_plate")+`.json`,{
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                    "item": pressurePlate
                    }
                ],
                "result": {
                    "item": slab,
                    "count": 1
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks","door")+`.json`,{
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                    "item": door
                    }
                ],
                "result": {
                    "item": slab,
                    "count": 2
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks","trapdoor")+`.json`,{
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                    "item": trapdoor
                    }
                ],
                "result": {
                    "item": slab,
                    "count": 1
                }
            })
        }

    })
})