import { Schema } from 'mongoose'

import { LayoutSchema } from './layout.schema'

export const PageSchema = new Schema({
  type: {
    type: String,
    required: [true, 'O tipo da página (frente ou verso) é obrigatório']
  },
  text: {
    type: String,
    required: [true, 'O texto da página é obrigatório']
  },
  image: {
    type: String,
    required: [true, 'A imagem de fundo da página é obrigatória']
  },
  layout: {
    type: LayoutSchema,
    required: [true, 'O layout da página é obrigatório']
  }
})
