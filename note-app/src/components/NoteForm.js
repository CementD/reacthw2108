import React from "react";
import "./NotesApp.css"

class NoteForm extends React.Component {
    render() {
        const { title, description, tagInput, onChange, onAdd } = this.props;

        return (
            <div className="note-form">
                <h2 className="section-title">Add a Note</h2>
                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={title}
                    onChange={onChange}
                    className="input-field"
                />
                <textarea
                    name="description"
                    placeholder="Description"
                    value={description}
                    onChange={onChange}
                    className="textarea-field"
                />
                <input
                    type="text"
                    name="tagInput"
                    placeholder="Tags (comma separated)"
                    value={tagInput}
                    onChange={onChange}
                    className="input-field"
                />
                <button onClick={onAdd} className="btn">
                    Add Note
                </button>
            </div>
        );
    }
}

export default NoteForm;