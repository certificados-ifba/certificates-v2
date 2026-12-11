import * as mongoose from 'mongoose'

import { CriterionSchema } from './criterion.schema'
import { PageSchema } from './page.schema'

function transformValue(doc, ret: { [key: string]: any }) {
  delete ret._id
}

export const ModelSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, 'A certificação é obrigatória']
    },
    name: {
      type: String,
      required: [true, 'O nome do modelo é obrigatório']
    },
    pages: {
      type: [PageSchema],
      required: [true, 'O modelo precisa ter ao menos uma página']
    },
    criterions: {
      type: [CriterionSchema],
      required: false
    },
    is_default: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    },
    toObject: {
      virtuals: true,
      versionKey: false,
      transform: transformValue
    },
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: transformValue
    }
  }
)
