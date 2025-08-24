import React from "react";
import "./NotesApp.css"

class Note extends React.Component {
    render() {
        const { note, onDelete } = this.props;

        return (
            <li className="note-card">
                <div className="note-header">
                    <h3 className="note-title">{note.title}</h3>
                    <button onClick={() => onDelete(note.id)} className="btn-delete">
                        ✖
                    </button>
                </div>
                <p className="note-description">{note.description}</p>
                <div className="note-tags">
                    {note.tags.map((tag, index) => (
                        <span key={index} className="note-tag">
                            #{tag}
                        </span>
                    ))}
                </div>
            </li>
        );
    }
}

export default Note;
