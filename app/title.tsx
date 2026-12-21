'use client'

export default function Title(props: { name:string }) {
    return <h1 className="text-4xl">{props.name}</h1>
}