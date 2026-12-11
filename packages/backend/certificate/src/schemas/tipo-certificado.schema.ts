import * as mongoose from 'mongoose'

function transformValue(doc, ret: { [key: string]: any }) {
  delete ret._id
  ret.start_date = ret.start_date.toISOString().substr(0, 10)
  ret.end_date = ret.end_date.toISOString().substr(0, 10)
}

export const TipoCertificadoSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'O usuário é obrigatório']
    },
    name: {
      type: String,
      required: [true, 'O nome é obrigatório']
    },
    local: {
      type: String,
      required: [true, 'O local é obrigatório']
    },
    initials: String,
    year: {
      type: String,
      required: [true, 'O ano é obrigatório']
    },
    edition: {
      type: String,
      required: [true, 'A edição é obrigatória']
    },
    start_date: {
      type: Date,
      required: [true, 'A data de início é obrigatória']
    },
    end_date: {
      type: Date,
      required: [true, 'A data de término é obrigatória']
    },
    status: {
      type: String,
      enum: ['DRAFT', 'PUBLISHED', 'REVIEW'],
      default: 'DRAFT'
    }
  },
  {
    collection: 'certifications',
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

// TipoCertificadoSchema.pre('validate', function (next) {
//   const self = this as ITipoCertificado

//   if (this.isModified('user_id') && self.created_at) {
//     this.invalidate('user_id', 'The field value can not be updated')
//   }
//   next()
// })
