import React, { PureComponent } from 'react'

import ColumnName from './ColumnName.jsx'
import SC_ToggleButton from './SC_ToggleButton.jsx'

export default class ChainColumn extends PureComponent {
  constructor(props) {
    super(props)
  }

  handleEffectToggle = (effectIndex) => {
    const { chain, handleEffectToggle } = this.props
    handleEffectToggle(chain.id, effectIndex)
  }

  render() {
    const { chain } = this.props
    const effectElements = []

    chain.settings.effects.forEach((effect, i) => {
      effectElements.push(
        <SC_ToggleButton
          text={effect}
          isOn={chain.enabledEffects[i]}
          handleClick={() => this.handleEffectToggle(i)}
          key={i}
        />
      )
    })

    return (
      <div className="ChainColumn">
        <ColumnName name={chain.name} />
        {effectElements}
      </div>
    )
  }
}
