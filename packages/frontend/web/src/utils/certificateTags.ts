// Substituição das tags de campos dinâmicos do modelo de certificado.
// Toda tag oferecida no editor (components/variableModal/list.ts) precisa ter
// um valor aqui; o assistente de publicação e a lista de certificados usam
// esta mesma função, para que o PDF gerado seja igual nos dois lugares.

export interface ICertificateTagData {
  participantName?: string
  participantCpf?: string
  eventName?: string
  eventInitials?: string
  eventEdition?: string
  eventLocal?: string
  eventYear?: string
  eventStartDate?: string | Date
  eventEndDate?: string | Date
  activityName?: string
  activityTypeName?: string
  functionName?: string
  workload?: number
  startDate?: string | Date
  endDate?: string | Date
  authorshipOrder?: string
  additionalField?: string
}

// As datas chegam sem horário (AAAA-MM-DD) ou ao meio-dia UTC; formatar em
// UTC evita que o dia "volte" um dia no fuso de Brasília.
const formatDay = (date: Date, withMonthAndYear: boolean): string =>
  date.toLocaleDateString(
    'pt-BR',
    withMonthAndYear
      ? { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }
      : { day: '2-digit', timeZone: 'UTC' }
  )

export const formatCertificateDateRange = (
  startDate?: string | Date,
  endDate?: string | Date
): string => {
  if (!startDate) return ''
  const start = new Date(startDate)
  const end = endDate ? new Date(endDate) : start
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return ''

  const sameYear = start.getUTCFullYear() === end.getUTCFullYear()
  const sameMonth = sameYear && start.getUTCMonth() === end.getUTCMonth()
  const sameDay = sameMonth && start.getUTCDate() === end.getUTCDate()

  if (sameDay) return formatDay(start, true)
  if (sameMonth) return `${formatDay(start, false)} a ${formatDay(end, true)}`
  if (sameYear) {
    const startDayMonth = start.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      timeZone: 'UTC'
    })
    return `${startDayMonth} a ${formatDay(end, true)}`
  }
  return `${formatDay(start, true)} a ${formatDay(end, true)}`
}

const formatCpf = (cpf?: string): string => {
  const digits = (cpf || '').replace(/\D/g, '')
  if (digits.length !== 11) return cpf || ''
  return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
}

export const substituteCertificateTags = (
  html: string,
  data: ICertificateTagData
): string => {
  if (!html) return ''

  const functionName = (data.functionName || '').toLowerCase()
  const activityTypeName = (data.activityTypeName || '').toLowerCase()

  const values: Record<string, string> = {
    atividade_titulo: data.activityName || '',
    evento_ano: data.eventYear || '',
    evento_edicao: data.eventEdition || '',
    evento_local: data.eventLocal || '',
    evento_nome: data.eventName || '',
    evento_periodo: formatCertificateDateRange(
      data.eventStartDate,
      data.eventEndDate
    ),
    evento_sigla: data.eventInitials || '',
    funcao_nome: functionName,
    participacao_carga_horaria:
      data.workload !== undefined && data.workload !== null
        ? `${data.workload} horas`
        : '',
    participacao_ordem_autoria: data.authorshipOrder || '',
    participacao_periodo: formatCertificateDateRange(
      data.startDate,
      data.endDate
    ),
    participacao_texto_adicional: data.additionalField || '',
    participante_cpf: formatCpf(data.participantCpf),
    participante_nome: data.participantName || '',
    tipoAtividade_nome: activityTypeName,
    // Tags antigas, mantidas como eram para modelos criados antes da lista atual
    tipo_atividade: data.activityTypeName || '',
    tipo_funcao: data.functionName || '',
    criterioVisualizado: data.functionName || ''
  }

  return html.replace(/\[([A-Za-z_]+)\]/g, (tag, name: string) =>
    Object.prototype.hasOwnProperty.call(values, name) ? values[name] : tag
  )
}
