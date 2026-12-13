StartupEvents.registry("item",event=>{

    function placeholder(id)
    {
        event.create(id).tooltip("This item will later be replaced by a real thing")
    }

    placeholder("naturesaura:ancient_trapdoor")
    placeholder("naturesaura:ancient_pressure_plate")
    placeholder("naturesaura:ancient_door")
    placeholder("ars_nouveau:archwood_sign")
})