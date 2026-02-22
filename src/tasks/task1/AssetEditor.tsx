import React, { Component } from "react";
import type { Asset } from "./Task1";

type Props = {
  onUpdate: (asset: Asset) => void;
};

type State = {
  name: string;
  symbol: string;
  value: number;
  change: number;
};

class AssetEditor extends Component<Props, State> {
  state: State = { name: "", symbol: "", value: 0, change: 0 };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({ [name]: name === "name" || name === "symbol" ? value : Number(value) } as State);
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    this.props.onUpdate(this.state);
    this.setState({ name: "", symbol: "", value: 0, change: 0 });
  };

  render() {
    const { name, symbol, value, change } = this.state;
    return (
      <form onSubmit={this.handleSubmit}>
        <input type="text" name="name" placeholder="Name" value={name} onChange={this.handleChange} required />
        <input type="text" name="symbol" placeholder="Symbol" value={symbol} onChange={this.handleChange} required />
        <input type="number" name="value" placeholder="Value" value={value} onChange={this.handleChange} required />
        <input type="number" name="change" placeholder="Change %" value={change} onChange={this.handleChange} required />
        <button type="submit">Add / Update Asset</button>
      </form>
    );
  }
}

export default AssetEditor;