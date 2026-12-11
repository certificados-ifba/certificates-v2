import * as mongoose from 'mongoose'

function transformValue(doc, ret: { [key: string]: any }) {
  delete ret._id
  ret.start_date = ret.start_date.toISOString().substr(0, 10)
  ret.end_date = ret.end_date.toISOString().substr(0, 10)
}

export const ActivitySchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, 'A certificação é obrigatória']
    },
    type: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Generic',
      required: [true, 'O tipo é obrigatório']
    },
    name: {
      type: String,
      required: [true, 'O nome é obrigatório']
    },
    workload: {
      type: Number,
      required: [true, 'A carga horária é obrigatória']
    },
    start_date: {
      type: Date,
      required: [true, 'A data de início é obrigatória']
    },
    end_date: {
      type: Date,
      required: [true, 'A data de término é obrigatória']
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
