<script>
  import { onMount } from "svelte";
  import CardList from "./Cards.svelte";
  import Card from "./lib/components/CardProxy.svelte";

  let basics = [];
  let isLoading = true;

  onMount(async () => {
    const cardFetch = await fetch("/data/cards.json");
    const cards = await cardFetch.json();
    basics = cards.slice(1, 4);
    isLoading = false;
  });
</script>

<CardList>
  {#if isLoading}
    loading...
  {:else}
    {#each basics as card, index}
      <Card
        id={card.id}
        name={card.name}
        img={card.images.large}
        number={card.number}
        types={card.types}
        supertype={card.supertype}
        subtypes={card.subtypes}
      />
    {/each}
  {/if}
</CardList>