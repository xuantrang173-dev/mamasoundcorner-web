import type { APIRoute, GetStaticPaths } from 'astro';
import { ogCards, renderOg } from '../../data/og';

export const getStaticPaths = (async () => Object.entries(await ogCards()).map(([name, card]) => ({ params: { name }, props: { card } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderOg(props.card)), { headers: { 'Content-Type': 'image/jpeg' } });
