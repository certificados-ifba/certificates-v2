import { Schema } from 'mongoose'

export const AlignSchema = new Schema({
  name: {
    type: String,
    required: [true, 'A posição do código de validação é obrigatória']
  },
  value: {
    type: Number,
    required: [true, 'O deslocamento do código de validação é obrigatório']
  }
})

export const SidesSchema = new Schema({
  top: {
    type: String,
    required: [true, 'A margem superior é obrigatória']
  },
  right: {
    type: Number,
    required: [true, 'A margem direita é obrigatória']
  },
  bottom: {
    type: Number,
    required: [true, 'A margem inferior é obrigatória']
  },
  left: {
    type: String,
    required: [true, 'A margem esquerda é obrigatória']
  }
})

export const LayoutSchema = new Schema({
  orientation: {
    type: String,
    required: false,
    default: 'horizontal'
  },
  padding: {
    type: SidesSchema,
    required: [true, 'As margens do texto são obrigatórias']
  },
  vertical: {
    type: AlignSchema,
    required: [true, 'A posição vertical do código de validação é obrigatória']
  },
  horizontal: {
    type: AlignSchema,
    required: [true, 'A posição horizontal do código de validação é obrigatória']
  }
})
