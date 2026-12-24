export type Categories = 'code' | 'cyber' | 'fashion' | 'arts' | 'photography' | 'gender'

export type Post = {
    title: string,
    categories: Categories[]
    description: string
    filename: string
    slug: string
    date: string
    edited: string
    published: boolean
}