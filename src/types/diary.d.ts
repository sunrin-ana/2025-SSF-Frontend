interface DiaryEntry {
    id: number,
    user_id: number,
    title: string,
    content: string,
    images: string[],
    category: string,
    created_at: string,
    is_submitted: boolean,
    email_sent: boolean
}