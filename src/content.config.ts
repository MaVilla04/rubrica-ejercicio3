import { file } from 'astro/loaders';
import {z, defineCollection } from 'astro:content';

const lugares = defineCollection({
    loader: file('src/data/lugares.json'),
    schema: z.object({
        nombre: z.string(),
        imagen: z.string(),
        descripcion: z.string(),
        ubicacion: z.string(),
    })
})

export const collections = {lugares}